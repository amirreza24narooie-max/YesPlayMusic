'use strict';
/*
 * MusicLand API server — zero dependencies (Node >= 18 built-ins only).
 * Serves the static app from ../music-land and a JSON REST API under /api.
 *
 * Env vars:
 *   PORT                 listen port (default 8000)
 *   JWT_SECRET           token signing secret (REQUIRED in production)
 *   ADMIN_PASSWORD       admin password (default: Amirreza24n — CHANGE IT)
 *   KAVENEGAR_API_KEY    enables real SMS via Kavenegar verify lookup
 *   ALLOW_DEV_OTP=1      include the OTP code in API responses (local dev only!)
 *   DB_PATH              path to JSON db file (default ./db.json)
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const PORT = process.env.PORT || 8000;
const ROOT = path.join(__dirname, '..', 'music-land');
const DB_PATH = process.env.DB_PATH || path.join(__dirname, 'db.json');
let SECRET = process.env.JWT_SECRET || 'dev-secret-change-me';
if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  SECRET = crypto.randomBytes(32).toString('hex');
  console.warn('[warn] JWT_SECRET env is not set — generated an ephemeral secret. Tokens will reset on restart. Set JWT_SECRET!');
}
const ALLOW_DEV_OTP = process.env.ALLOW_DEV_OTP === '1' || process.env.NODE_ENV !== 'production';

/* ---------- admin identity (hashes only, same scheme as the web client) ---------- */
function fnv1a(str, seed) {
  let h = seed >>> 0;
  for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
  return (h >>> 0).toString(16).padStart(8, '0');
}
function adminHash(s) { return fnv1a('ml-admin:' + s, 2166136261) + fnv1a('ml-admin:' + s, 4242424242); }
function adminPassHash(p) { return fnv1a('ml-adminpass:' + p, 2166136261) + fnv1a('ml-adminpass:' + p, 4242424242); }
const ADMIN_HASHES = ['6ec1007bff336260', '835ee21f7a1d3810'];
const ADMIN_PASS_DEFAULT = '55a321b25ccaa02d'; // hash of the default admin password
function isAdminContact(contact) { return ADMIN_HASHES.includes(adminHash(contact)); }
function adminPassOk(pw) {
  if (process.env.ADMIN_PASSWORD) return pw === process.env.ADMIN_PASSWORD;
  return adminPassHash(pw || '') === ADMIN_PASS_DEFAULT;
}

/* ---------- db (JSON file) ---------- */
let db = { users: [], otps: {} };
try { db = Object.assign(db, JSON.parse(fs.readFileSync(DB_PATH, 'utf8'))); } catch (e) { /* fresh db */ }
function saveDb() { try { fs.writeFileSync(DB_PATH, JSON.stringify(db, null, 2)); } catch (e) { console.error('db write failed', e.message); } }

/* ---------- helpers ---------- */
function normalizeContact(v) {
  v = String(v || '').trim()
    .replace(/[۰-۹]/g, ch => '۰۱۲۳۴۵۶۷۸۹'.indexOf(ch))
    .replace(/[٠-٩]/g, ch => '٠١٢٣٤٥٦٧٨٩'.indexOf(ch));
  if (v.includes('@')) return v.toLowerCase().replace(/\s+/g, '');
  let dg = v.replace(/\D/g, '');
  if (dg.startsWith('98') && dg.length === 12) dg = '0' + dg.slice(2);
  return dg;
}
function validContact(c) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c) || /^09\d{9}$/.test(c); }
function isPhone(c) { return /^09\d{9}$/.test(c); }
function hashPw(salt, pw) { return crypto.pbkdf2Sync(String(pw), salt, 10000, 32, 'sha256').toString('hex'); }
function newId() { return 'u' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8); }
function publicUser(u) { return { id: u.id, name: u.name, contact: u.contact, admin: !!u.admin, createdAt: u.createdAt }; }

function signToken(payload) {
  const h = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const p = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const s = crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest('base64url');
  return h + '.' + p + '.' + s;
}
function verifyToken(tok) {
  try {
    const parts = String(tok || '').split('.');
    if (parts.length !== 3) return null;
    const [h, p, s] = parts;
    const exp = crypto.createHmac('sha256', SECRET).update(h + '.' + p).digest('base64url');
    if (s.length !== exp.length || !crypto.timingSafeEqual(Buffer.from(s), Buffer.from(exp))) return null;
    const pl = JSON.parse(Buffer.from(p, 'base64url').toString());
    if (pl.exp && Date.now() > pl.exp) return null;
    return pl;
  } catch (e) { return null; }
}
function tokenFor(u) {
  return signToken({ sub: u.id, contact: u.contact, name: u.name, admin: !!u.admin, exp: Date.now() + 1000 * 60 * 60 * 24 * 30 });
}
function findUserByContact(contact) { return db.users.find(u => u.contact === contact); }
function findUserById(id) { return db.users.find(u => u.id === id); }
function authUser(req) {
  const h = req.headers.authorization || '';
  if (!h.startsWith('Bearer ')) return null;
  const pl = verifyToken(h.slice(7));
  if (!pl) return null;
  return findUserById(pl.sub) || null;
}

/* ---------- OTP ---------- */
function genOtp(contact, purpose) {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  const salt = crypto.randomBytes(8).toString('hex');
  db.otps[contact] = {
    salt: salt,
    hash: crypto.createHash('sha256').update(salt + ':' + code).digest('hex'),
    purpose: purpose || 'register',
    exp: Date.now() + 120000,
    attempts: 0
  };
  saveDb();
  return code;
}
async function sendSms(contact, code) {
  const key = process.env.KAVENEGAR_API_KEY;
  if (key) {
    try {
      const url = 'https://api.kavenegar.com/v1/' + key + '/verify/lookup.json?receptor=' +
        encodeURIComponent(contact) + '&token=' + code + '&template=MusicLandVerify';
      await fetch(url);
      console.log('[sms] code sent via Kavenegar to', contact);
    } catch (e) { console.error('[sms] Kavenegar failed:', e.message); }
  } else {
    console.log('[dev SMS] to', contact, 'code', code);
  }
}
function checkOtp(contact, code, purpose) {
  const rec = db.otps[contact];
  if (!rec) return 'expired';
  if (Date.now() > rec.exp) return 'expired';
  if (rec.purpose && purpose && rec.purpose !== purpose) return 'wrong_code';
  if (rec.attempts >= 5) return 'too_many';
  const hash = crypto.createHash('sha256').update(rec.salt + ':' + String(code || '')).digest('hex');
  if (hash !== rec.hash) {
    rec.attempts++; saveDb();
    return rec.attempts >= 5 ? 'too_many' : 'wrong_code';
  }
  delete db.otps[contact]; saveDb();
  return 'ok';
}

/* ---------- HTTP plumbing ---------- */
function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, { 'Content-Type': 'application/json; charset=utf-8', 'Access-Control-Allow-Origin': '*' });
  res.end(body);
}
function readBody(req) {
  return new Promise(resolve => {
    let data = '';
    req.on('data', ch => { data += ch; if (data.length > 1e6) req.destroy(); });
    req.on('end', () => {
      try { resolve(data ? JSON.parse(data) : {}); } catch (e) { resolve({}); }
    });
    req.on('error', () => resolve({}));
  });
}

/* ---------- API routes ---------- */
async function handleApi(req, res, pathname) {
  const method = req.method;
  if (method === 'OPTIONS') { res.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type, Authorization', 'Access-Control-Allow-Methods': 'GET,POST,DELETE,OPTIONS' }); res.end(); return; }

  if (pathname === '/api/health' && method === 'GET') return sendJson(res, 200, { ok: true, time: Date.now() });

  // Jamendo licensed-track search. The client_id comes ONLY from the
  // JAMENDO_CLIENT_ID env var — never hard-coded, logged, or returned.
  if (pathname === '/api/jamendo/search' && method === 'GET') {
    const cid = process.env.JAMENDO_CLIENT_ID || '';
    if (!cid) return sendJson(res, 503, { error: 'jamendo_not_configured', message: 'Jamendo is not configured on the server (set JAMENDO_CLIENT_ID).' });
    let q = '', limit = 10, offset = 0;
    try { const u = new URL(req.url, 'http://localhost'); q = (u.searchParams.get('q') || '').trim(); limit = Math.min(50, Math.max(1, parseInt(u.searchParams.get('limit') || '10', 10) || 10)); offset = Math.max(0, parseInt(u.searchParams.get('offset') || '0', 10) || 0); } catch (e) {}
    if (!q) return sendJson(res, 400, { error: 'q_required', message: 'Missing search query q.' });
    const upstream = 'https://api.jamendo.com/v3.0/tracks/?client_id=' + encodeURIComponent(cid) + '&format=json&search=' + encodeURIComponent(q) + '&limit=' + limit + '&offset=' + offset + '&audioformat=mp32';
    try {
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 9000);
      const r = await fetch(upstream, { signal: ctrl.signal, headers: { 'Accept': 'application/json' } });
      clearTimeout(to);
      const j = await r.json().catch(() => null);
      const msg = (j && j.headers && (j.headers.error_message || j.headers.error)) || '';
      if (!j || !j.headers || j.headers.status !== 'success') {
        return sendJson(res, 502, { error: 'jamendo_error', message: (String(msg).slice(0, 200) || ('Jamendo API HTTP ' + r.status)) });
      }
      const results = (Array.isArray(j.results) ? j.results : []).map(t => {
        const out = { id: 'jamendo:' + t.id, title: t.name || '', artist: t.artist_name || '', cover: t.image || '', duration: Number(t.duration) || 0, streamUrl: t.audio || '', license: t.license_ccurl || '' };
        if (t.audiodownload_allowed === true && t.audiodownload) out.downloadUrl = t.audiodownload;
        return out;
      }).filter(t => t.streamUrl);
      return sendJson(res, 200, { ok: true, source: 'jamendo', results: results });
    } catch (e) { return sendJson(res, 502, { error: 'jamendo_unreachable', message: 'Could not reach the Jamendo API.' }); }
  }

  // Full-song source proxy: lets the web/PWA build reach the Persian
  // download-site APIs (MusicDel / ValaMusic / BeMelody / SongSara) even
  // when a browser blocks them via CORS. Allowlisted hosts only.
  if (pathname === '/api/src-proxy' && method === 'GET') {
    let u = '';
    try { u = new URL(req.url, 'http://localhost').searchParams.get('u') || ''; } catch (e) { u = ''; }
    const SRC_HOSTS = ['musicdel.ir', 'behmelody.in', 'vmusic.ir', 'songsara.net', 'musics-fa.com', 'upmusics.com', 'up-musics.ir', 'melodibox.app'];
    let target = null;
    try { target = new URL(u); } catch (e) { target = null; }
    if (!target || target.protocol !== 'https:' || !SRC_HOSTS.some(h => target.hostname === h || target.hostname.endsWith('.' + h))) return sendJson(res, 400, { error: 'bad_source' });
    try {
      const ctrl = new AbortController();
      const to = setTimeout(() => ctrl.abort(), 9000);
      const r = await fetch(target.href, { signal: ctrl.signal, headers: { 'User-Agent': 'Mozilla/5.0 MusicLand', 'Accept': 'application/json' } });
      clearTimeout(to);
      const body = await r.text();
      res.writeHead(r.ok ? 200 : 502, { 'Content-Type': (r.headers.get('content-type') || 'application/json; charset=utf-8'), 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store' });
      res.end(body);
    } catch (e) { return sendJson(res, 502, { error: 'source_unreachable' }); }
    return;
  }

  if (pathname === '/api/auth/otp/request' && method === 'POST') {
    const b = await readBody(req);
    const contact = normalizeContact(b.contact);
    if (!isPhone(contact)) return sendJson(res, 400, { error: 'invalid_contact' });
    const code = genOtp(contact, b.purpose || 'register');
    await sendSms(contact, code);
    const out = { ok: true, expiresIn: 120 };
    if (ALLOW_DEV_OTP) out.devCode = code;
    return sendJson(res, 200, out);
  }

  if (pathname === '/api/auth/register' && method === 'POST') {
    const b = await readBody(req);
    const name = String(b.name || '').trim();
    const contact = normalizeContact(b.contact);
    const password = String(b.password || '');
    if (!name || !validContact(contact) || password.length < 6) return sendJson(res, 400, { error: 'invalid' });
    if (isAdminContact(contact)) return sendJson(res, 403, { error: 'admin_reserved' });
    if (findUserByContact(contact)) return sendJson(res, 409, { error: 'exists' });
    if (isPhone(contact)) {
      const chk = checkOtp(contact, b.code, 'register');
      if (chk !== 'ok') return sendJson(res, 400, { error: chk });
    }
    const salt = crypto.randomBytes(16).toString('hex');
    const user = { id: newId(), name: name, contact: contact, salt: salt, pass: hashPw(salt, password), admin: false, createdAt: Date.now(), data: {} };
    db.users.push(user); saveDb();
    return sendJson(res, 200, { token: tokenFor(user), user: publicUser(user) });
  }

  if (pathname === '/api/auth/login' && method === 'POST') {
    const b = await readBody(req);
    const contact = normalizeContact(b.contact);
    const password = String(b.password || '');
    if (isAdminContact(contact)) return sendJson(res, 403, { error: 'admin_use_panel' });
    const user = findUserByContact(contact);
    if (!user || hashPw(user.salt, password) !== user.pass) return sendJson(res, 401, { error: 'invalid' });
    if (isPhone(contact)) {
      const code = genOtp(contact, 'login');
      await sendSms(contact, code);
      const out = { otpRequired: true };
      if (ALLOW_DEV_OTP) out.devCode = code;
      return sendJson(res, 200, out);
    }
    return sendJson(res, 200, { token: tokenFor(user), user: publicUser(user) });
  }

  if (pathname === '/api/auth/login/verify' && method === 'POST') {
    const b = await readBody(req);
    const contact = normalizeContact(b.contact);
    const chk = checkOtp(contact, b.code, 'login');
    if (chk !== 'ok') return sendJson(res, 400, { error: chk });
    const user = findUserByContact(contact);
    if (!user) return sendJson(res, 401, { error: 'invalid' });
    return sendJson(res, 200, { token: tokenFor(user), user: publicUser(user) });
  }

  if (pathname === '/api/auth/admin/login' && method === 'POST') {
    const b = await readBody(req);
    const contact = normalizeContact(b.contact);
    const password = String(b.password || '');
    if (!isAdminContact(contact) || !adminPassOk(password)) return sendJson(res, 401, { error: 'invalid' });
    let user = findUserByContact(contact);
    if (!user) {
      const salt = crypto.randomBytes(16).toString('hex');
      user = { id: 'admin', name: 'Admin', contact: contact, salt: salt, pass: hashPw(salt, crypto.randomBytes(16).toString('hex')), admin: true, createdAt: Date.now(), data: {} };
      db.users.push(user); saveDb();
    }
    return sendJson(res, 200, { token: tokenFor(user), user: publicUser(user) });
  }

  if (pathname === '/api/me' && method === 'GET') {
    const user = authUser(req);
    if (!user) return sendJson(res, 401, { error: 'unauthorized' });
    return sendJson(res, 200, { user: publicUser(user) });
  }

  if (pathname === '/api/me/data' && method === 'GET') {
    const user = authUser(req);
    if (!user) return sendJson(res, 401, { error: 'unauthorized' });
    return sendJson(res, 200, { data: user.data || {} });
  }

  if (pathname === '/api/me/data' && method === 'POST') {
    const user = authUser(req);
    if (!user) return sendJson(res, 401, { error: 'unauthorized' });
    const b = await readBody(req);
    if (b && typeof b.data === 'object' && b.data !== null) { user.data = b.data; saveDb(); }
    return sendJson(res, 200, { ok: true });
  }

  if (pathname === '/api/admin/users' && method === 'GET') {
    const user = authUser(req);
    if (!user || !user.admin) return sendJson(res, 401, { error: 'unauthorized' });
    return sendJson(res, 200, { users: db.users.map(publicUser) });
  }

  const adminUserMatch = pathname.match(/^\/api\/admin\/users\/([^/]+)$/);
  if (adminUserMatch && method === 'DELETE') {
    const user = authUser(req);
    if (!user || !user.admin) return sendJson(res, 401, { error: 'unauthorized' });
    const id = decodeURIComponent(adminUserMatch[1]);
    if (id === user.id) return sendJson(res, 400, { error: 'cannot_delete_self' });
    db.users = db.users.filter(u => u.id !== id);
    saveDb();
    return sendJson(res, 200, { ok: true });
  }

  return sendJson(res, 404, { error: 'not_found' });
}

/* ---------- static files ---------- */
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon'
};
const SHELL_PATH = '/v55'; // bump per release: stale clients cached at '/' escape to a fresh path
function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '' || rel === '/index.html') {
    res.writeHead(302, { 'Location': SHELL_PATH + '/', 'Cache-Control': 'no-store' });
    return res.end();
  }
  const vm = rel.match(/^\/v\d+(\/.*)?$/);
  if (vm) rel = vm[1] || '/';
  if (rel === '/' || rel === '') rel = '/index.html';
  const filePath = path.normalize(path.join(ROOT, rel));
  if (!filePath.startsWith(ROOT)) { res.writeHead(403); return res.end('Forbidden'); }
  fs.stat(filePath, (err, st) => {
    const target = (!err && st.isDirectory()) ? path.join(filePath, 'index.html') : filePath;
    fs.stat(target, (err2, tst) => {
      if (err2) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not Found'); }
      const ext = path.extname(target).toLowerCase();
      const etag = 'W/"' + tst.size + '-' + Math.round(tst.mtimeMs) + '"';
      const base = path.basename(target);
      const versioned = (req.url || '').indexOf('?v=') !== -1;
      const cc = (base === 'sw.js' || base === 'index.html') ? 'no-cache'
        : versioned ? 'public, max-age=31536000, immutable' : 'no-cache';
      const headers = { 'Content-Type': MIME[ext] || 'application/octet-stream', 'ETag': etag, 'Last-Modified': tst.mtime.toUTCString(), 'Cache-Control': cc };
      const inm = req.headers['if-none-match'];
      const ims = req.headers['if-modified-since'];
      if (inm === etag || (ims && Date.parse(ims) >= Math.floor(tst.mtimeMs / 1000) * 1000)) {
        res.writeHead(304, headers); return res.end();
      }
      fs.readFile(target, (e2, data) => {
        if (e2) { res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' }); return res.end('Not Found'); }
        res.writeHead(200, headers);
        res.end(data);
      });
    });
  });
}

const server = http.createServer((req, res) => {
  let pathname = '/';
  try { pathname = new URL(req.url, 'http://localhost').pathname; } catch (e) { pathname = '/'; }
  if (pathname.startsWith('/api/')) {
    handleApi(req, res, pathname).catch(e => { console.error(e); sendJson(res, 500, { error: 'server_error' }); });
  } else {
    serveStatic(req, res, pathname);
  }
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('MusicLand server listening on port ' + PORT);
  console.log('Static root:', ROOT);
  console.log('DB:', DB_PATH, '(' + db.users.length + ' users)');
  console.log('Dev OTP codes in responses:', ALLOW_DEV_OTP ? 'ON' : 'off');
  console.log('SMS provider:', process.env.KAVENEGAR_API_KEY ? 'Kavenegar' : 'mock (console)');
  if (process.env.NODE_ENV === 'production') {
    if (!ALLOW_DEV_OTP) console.log('[prod] dev OTP echo is OFF ✓');
    if (!process.env.ADMIN_PASSWORD) console.warn('[warn] ADMIN_PASSWORD env not set — using the default admin password. Set it!');
    if (!process.env.KAVENEGAR_API_KEY) console.log('[prod] tip: set KAVENEGAR_API_KEY to send real SMS codes.');
  }
});

function gracefulShutdown(sig) {
  console.log('Received ' + sig + ' — saving DB and closing…');
  saveDb();
  server.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 5000).unref();
}
process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
