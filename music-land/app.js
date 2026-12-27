// ===== MusicLand App v2 — Professional Layout =====
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));

// ---------- Helpers ----------
const keyOf = (cid, title) => cid + '|' + title;
function parseKey(k){
  const i = k.indexOf('|'); if(i>-1) return {cid:k.slice(0,i), title:k.slice(i+1)};
  const j = k.indexOf(':'); return {cid:k.slice(0,j), title:k.slice(j+1)}; // migrate old format
}
function getByKey(k){
  const {cid,title} = parseKey(k);
  const c = COUNTRIES.find(x=>x.id===cid); if(!c) return null;
  const idx = c.tracks.findIndex(t=>t.t===title); if(idx<0) return null;
  return {t:c.tracks[idx], c, idx};
}
function coverStyle(seed){ let h=0; for(const ch of String(seed)) h=(h*31+ch.charCodeAt(0))%360; return `background:linear-gradient(135deg,hsl(${h},70%,45%),hsl(${(h+60)%360},75%,55%))`; }
function platformBar(label,val,color){ return `<span class="score-pill">${label} <span class="mini-bar"><i style="width:${val}%;background:${color}"></i></span> <b>${val}</b></span>`; }
function avgScore(c){ return Math.round(c.tracks.reduce((s,t)=>s+mlScore(t.s),0)/c.tracks.length); }
function enc(s){ return encodeURIComponent(s); }
function dec(s){ try{ return decodeURIComponent(s); }catch(e){ return s; } }

// ---------- State ----------
const load = (k,d)=>{ try{ return JSON.parse(localStorage.getItem(k)) ?? d; }catch(e){ return d; } };
let state = {
  view:'home', countryId:null, tab:'tracks', region:'all', libTab:'favs', openPlaylistId:null,
  favorites: load('ml_favs',[]).map(k=>{ const p=parseKey(k); return keyOf(p.cid,p.title); }),
  visited: load('ml_visited',[]),
  playlists: load('ml_playlists',[]),
  history: load('ml_history',[]),
  queue:[], current:null, playing:false, progress:0, timer:null, duration:210,
  fusionA:'iran', fusionB:'japan', worldPlatform:'all', decade:2020,
  xp: parseInt(localStorage.getItem('ml_xp')||'0'),
  resultsKeys:[], pendingAddKey:null
};
function save(){
  localStorage.setItem('ml_favs', JSON.stringify(state.favorites));
  localStorage.setItem('ml_visited', JSON.stringify(state.visited));
  localStorage.setItem('ml_playlists', JSON.stringify(state.playlists));
  localStorage.setItem('ml_history', JSON.stringify(state.history));
  localStorage.setItem('ml_xp', state.xp);
}
function toast(msg){ const t=$('#toast'); if(!t) return; t.textContent=msg; t.classList.add('show'); clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove('show'),2600); }
function addXP(n){ state.xp+=n; save(); renderPassport(); }

// ---------- Catalogue definitions ----------
const MOODS = [
  {id:'energy',     icon:'⚡', name:'پرانرژی',      sub:'برای تمرین و جاده',      g:'linear-gradient(135deg,#f59e0b,#ef4444)'},
  {id:'dance',      icon:'💃', name:'رقص و مهمونی', sub:'بدون توقف برقص',          g:'linear-gradient(135deg,#ec4899,#8b5cf6)'},
  {id:'acoustic',   icon:'🎸', name:'آکوستیک و آرام',sub:'گیتار و احساس',          g:'linear-gradient(135deg,#10b981,#06b6d4)'},
  {id:'electronic', icon:'🎛️', name:'الکترونیک',    sub:'بیت‌های آینده',           g:'linear-gradient(135deg,#06b6d4,#3b82f6)'},
  {id:'traditional',icon:'🏺', name:'سنتی و اصیل',  sub:'ریشه و هویت',             g:'linear-gradient(135deg,#f59e0b,#92400e)'},
  {id:'modern',     icon:'🚀', name:'مدرن و تاپ',   sub:'صدای نسل امروز',          g:'linear-gradient(135deg,#7c3aed,#ec4899)'},
];
const REGIONS = [
  {id:'asia',     icon:'🌏', name:'آسیا',       g:'linear-gradient(135deg,#ef4444,#f59e0b)'},
  {id:'europe',   icon:'🏰', name:'اروپا',      g:'linear-gradient(135deg,#3b82f6,#06b6d4)'},
  {id:'americas', icon:'🗽', name:'آمریکا',     g:'linear-gradient(135deg,#8b5cf6,#ec4899)'},
  {id:'africa',   icon:'🦁', name:'آفریقا',     g:'linear-gradient(135deg,#10b981,#84cc16)'},
  {id:'oceania',  icon:'🏝️', name:'اقیانوسیه',  g:'linear-gradient(135deg,#06b6d4,#14b8a6)'},
];
const PLATFORMS = [
  {id:'sp', name:'Spotify',     icon:'🟢', color:'#1db954', g:'linear-gradient(135deg,#14532d,#1db954)'},
  {id:'ap', name:'Apple Music', icon:'🍎', color:'#fa2d48', g:'linear-gradient(135deg,#7f1d1d,#fa2d48)'},
  {id:'sc', name:'SoundCloud',  icon:'🟠', color:'#ff7700', g:'linear-gradient(135deg,#7c2d12,#ff7700)'},
  {id:'bc', name:'Bandcamp',    icon:'🎧', color:'#629aa9', g:'linear-gradient(135deg,#164e63,#629aa9)'},
];
const GENRE_ICONS = {'پاپ':'🎤','راک':'🎸','الکترونیک':'🎛️','سنتی':'🎻','هیپ‌هاپ':'🎙️','جاز':'🎷','فلامنکو':'💃','رجئتون':'🔥','پاپ لاتین':'🌶️','کانتری':'🤠','R&B':'🎵','ایندie':'🌿','شانسون':'🗼','متال صنعتی':'🤘','کراوت‌راک':'🌀','تلفیقی':'🌈','راک صنعتی':'🏭','بلوز':'🎩','سول':'✨','کلاسیک':'🎼','مردمی':'🎪','آفروبیت':'🥁','سامبا':'🎉','تانگو':'🌹','کی‌پاپ':'💜'};

// ---------- Navigation ----------
function showView(v){
  state.view=v;
  $$('.view').forEach(el=>el.classList.remove('active'));
  const el=$('#view-'+v); if(el) el.classList.add('active');
  const map={country:'countries',results:'browse'};
  const navKey = map[v]||v;
  $$('.side-nav button[data-view]').forEach(b=>b.classList.toggle('active', b.dataset.view===navKey));
  window.scrollTo({top:0,behavior:'smooth'});
  toggleSidebar(false);
  if(v==='world') renderWorld();
  if(v==='library') renderLibrary();
  if(v==='fusion') renderFusion();
  if(v==='browse') renderBrowse();
}
$$('.side-nav button[data-view]').forEach(b=> b.addEventListener('click', ()=> showView(b.dataset.view)));
function toggleSidebar(open){
  const s=$('#sidebar'), b=$('#side-backdrop'); if(!s) return;
  s.classList.toggle('open', !!open);
  if(b) b.classList.toggle('open', !!open);
}
function openRegion(r){
  state.region=r;
  $$('.chip[data-region]').forEach(x=>x.classList.toggle('active', x.dataset.region===r));
  renderCountries(); showView('countries');
}

// ---------- Track row (shared) ----------
function trackRow(t,c,i){
  const sc=mlScore(t.s), key=keyOf(c.id,t.t);
  const isFav=state.favorites.includes(key);
  const isCur=state.current && state.current.key===key;
  return `<div class="track ${isCur?'playing':''}" data-trackkey="${esc(key)}">
    <button class="play-btn" onclick="playKey('${enc(key)}')" title="پخش">${isCur&&state.playing?'⏸':'▶'}</button>
    <div class="cover" style="${coverStyle(t.t)}">${c.flag}</div>
    <div class="track-info"><b>${esc(t.t)}</b><span>${esc(t.a)} • ${esc(c.fa)} • ${t.al} • ${t.y} • ${t.d}</span></div>
    <div class="scores">${platformBar('Spotify',t.s.sp,'#1db954')}${platformBar('Apple',t.s.ap,'#fa2d48')}${platformBar('SoundCloud',t.s.sc,'#ff7700')}${platformBar('Bandcamp',t.s.bc,'#629aa9')}</div>
    <span class="track-plays">▶ ${t.p}</span>
    <span class="ml-badge" title="امتیاز موزیک‌لند">${sc}</span>
    <button class="mini-btn ${isFav?'liked':''}" data-favkey="${esc(key)}" onclick="toggleFavKey('${enc(key)}')" title="علاقه‌مندی">${isFav?'❤️':'🤍'}</button>
    <button class="mini-btn" onclick="addToPlaylistFlow('${enc(key)}')" title="افزودن به پلی‌لیست">➕</button>
    <button class="mini-btn" onclick="showStory('${enc(key)}')" title="داستان آهنگ">📖</button>
  </div>`;
}
function rowFor(enriched){ const c=enriched.country; const t=c.tracks.find(x=>x.t===enriched.t); return trackRow(t,c,c.tracks.indexOf(t)); }
function rowsFor(list){ return list.map(rowFor).join('') || `<div class="empty">چیزی پیدا نشد 😕</div>`; }

// ---------- HOME ----------
function renderHome(){
  $('#home-moods').innerHTML = MOODS.map(m=>`
    <div class="mood-card" onclick="openMood('${m.id}')">
      <span class="mi">${m.icon}</span><b>${m.name}</b><span>${m.sub}</span>
    </div>`).join('');
  let pool=allTracks();
  if(state.visited.length){ const p=pool.filter(t=>state.visited.includes(t.country.id)); if(p.length>=4) pool=p; }
  pool=[...pool].sort((a,b)=>b.score-a.score).slice(0,7);
  $('#reco-sub').textContent = state.visited.length ? 'بر اساس کشورهایی که بازدید کردی' : 'بر اساس بهترین‌های جهان';
  $('#home-reco').innerHTML = rowsFor(pool);
  const feat=[...COUNTRIES].sort((a,b)=>avgScore(b)-avgScore(a)).slice(0,6);
  $('#home-countries').innerHTML = feat.map(countryCard).join('');
  const top=allArtists().slice(0,5);
  $('#home-top-artists').innerHTML = top.map((a,i)=>`
    <div class="leader-row" onclick="openCountry('${a.country.id}')">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      <div class="avatar" style="${coverStyle(a.n)}">${esc(a.n[0])}</div>
      <div class="info"><b>${esc(a.n)} ${a.country.flag}</b><span>${esc(a.g)} • ${a.country.fa} • ${a.l} شنونده ماهانه</span></div>
      <span class="ml-badge">${a.s}</span>
    </div>`).join('');
}

// ---------- BROWSE ----------
function genreCounts(){
  const map={};
  COUNTRIES.forEach(c=> c.genres.forEach(g=>{ map[g]=(map[g]||0)+1; }));
  return Object.entries(map).sort((a,b)=>b[1]-a[1]);
}
function decadeList(){
  const years=allTracks().map(t=>t.y);
  const min=Math.floor(Math.min(...years)/10)*10, max=Math.floor(Math.max(...years)/10)*10;
  const out=[]; for(let d=min;d<=max;d+=10) out.push(d);
  return out;
}
function renderBrowse(){
  $('#browse-moods').innerHTML = MOODS.map(m=>{
    const n=allTracks().filter(t=>t.country.dna[m.id]>=70).length;
    return `<div class="cat-card" style="background:${m.g}" onclick="openMood('${m.id}')"><span class="ci">${m.icon}</span><b>${m.name}</b><span>${m.sub} • ${n} آهنگ</span></div>`;
  }).join('');
  const gc=genreCounts().slice(0,12);
  $('#browse-genres').innerHTML = gc.map(([g,n])=>`
    <div class="cat-card" style="background:linear-gradient(135deg,#1e1b4b,#312e81)" onclick="openGenre('${esc(g)}')"><span class="ci">${GENRE_ICONS[g]||'🎶'}</span><b>${esc(g)}</b><span>${n} کشور</span></div>`).join('');
  $('#browse-regions').innerHTML = REGIONS.map(r=>{
    const n=COUNTRIES.filter(c=>c.region===r.id).length;
    return `<div class="cat-card" style="background:${r.g}" onclick="openRegion('${r.id}')"><span class="ci">${r.icon}</span><b>${r.name}</b><span>${n} کشور</span></div>`;
  }).join('');
  $('#browse-decades').innerHTML = decadeList().map(d=>{
    const n=allTracks().filter(t=>t.y>=d&&t.y<d+10).length;
    return `<div class="cat-card" style="background:linear-gradient(135deg,#292524,#44403c)" onclick="openDecade(${d})"><span class="ci">📻</span><b>دهه ${d}</b><span>${d}s • ${n} آهنگ</span></div>`;
  }).join('');
  $('#browse-platforms').innerHTML = PLATFORMS.map(p=>{
    const top=[...allTracks()].sort((a,b)=>b.s[p.id]-a.s[p.id])[0];
    return `<div class="cat-card" style="background:${p.g}" onclick="openPlatform('${p.id}')"><span class="ci">${p.icon}</span><b>${p.name}</b><span>بهترین: ${esc(top.t)}</span></div>`;
  }).join('');
}
function openResults(title, sub, tracks){
  state.resultsKeys = tracks.map(t=>keyOf(t.country.id,t.t));
  $('#results-title').textContent=title;
  $('#results-sub').textContent=sub;
  $('#results-list').innerHTML = rowsFor(tracks);
  showView('results');
}
function openMood(id){
  const m=MOODS.find(x=>x.id===id);
  const tracks=allTracks().filter(t=>t.country.dna[id]>=65)
    .sort((a,b)=> b.country.dna[id]-a.country.dna[id] || b.score-a.score).slice(0,25);
  openResults(`${m.icon} ${m.name}`, `${m.sub} • ${tracks.length} آهنگ منتخب موزیک‌لند`, tracks);
}
function openGenre(g){
  const tracks=allTracks().filter(t=>t.country.genres.includes(g)).sort((a,b)=>b.score-a.score).slice(0,25);
  openResults(`${GENRE_ICONS[g]||'🎶'} ${g}`, `بهترین‌های ژانر ${g} از کشورهای مختلف`, tracks);
}
function openDecade(d){
  const tracks=allTracks().filter(t=>t.y>=d&&t.y<d+10).sort((a,b)=>b.score-a.score).slice(0,25);
  openResults(`📻 دهه ${d}`, `شاهکارهای سال‌های ${d} تا ${d+9}`, tracks);
}
function openPlatform(pid){
  const p=PLATFORMS.find(x=>x.id===pid);
  const tracks=[...allTracks()].sort((a,b)=>b.s[pid]-a.s[pid]).slice(0,25);
  openResults(`${p.icon} برترین‌های ${p.name}`, `مرتب‌شده بر اساس امتیاز ${p.name}`, tracks);
}
$('#results-playall').addEventListener('click', ()=>{
  if(state.resultsKeys.length) playKey(state.resultsKeys[0], state.resultsKeys);
});

// ---------- COUNTRIES ----------
function countryCard(c){
  return `<article class="country-card" onclick="openCountry('${c.id}')">
    <div class="cc-top" style="background:linear-gradient(135deg,${c.c1},${c.c2})">
      <span style="position:relative;z-index:1">${c.flag}</span>
      <span class="cc-score">⭐ ${avgScore(c)}</span>
    </div>
    <div class="cc-body">
      <h3>${c.fa}</h3><div class="en">${c.en.toUpperCase()} • ${c.capital}</div>
      <div class="genres">${c.genres.slice(0,3).map(g=>`<span class="genre">${esc(g)}</span>`).join('')}</div>
      <div class="cc-meta"><span>🎵 ${c.tracks.length} آهنگ</span><span>🎤 ${c.artists.length} هنرمند</span><span>⚡ ${c.dna.energy}</span></div>
      <button class="cc-btn">ورود به کشور ←</button>
    </div></article>`;
}
function renderCountries(){
  const q=($('#country-search')?.value||'').trim().toLowerCase();
  let list=COUNTRIES.filter(c=> state.region==='all' || c.region===state.region);
  if(q) list=list.filter(c=> c.fa.includes(q)||c.en.toLowerCase().includes(q)||c.genres.some(g=>g.toLowerCase().includes(q)));
  $('#countries-grid').innerHTML = list.length ? list.map(countryCard).join('') : `<div class="empty">کشوری پیدا نشد 😕<br>یه کلمه دیگه امتحان کن</div>`;
}
$$('.chip[data-region]').forEach(ch=> ch.addEventListener('click', ()=>{
  $$('.chip[data-region]').forEach(x=>x.classList.remove('active')); ch.classList.add('active');
  state.region=ch.dataset.region; renderCountries();
}));

// ---------- COUNTRY DETAIL ----------
function openCountry(id){
  state.countryId=id; state.tab='tracks';
  if(!state.visited.includes(id)){ state.visited.push(id); addXP(50); toast('🎫 مهر کشور در پاسپورتت زده شد! +۵۰ XP'); }
  save(); renderCountryDetail(); renderHome(); showView('country');
}
function renderCountryDetail(){
  const c=COUNTRIES.find(x=>x.id===state.countryId); if(!c) return;
  const tabs=[['tracks','🎵 آهنگ‌های برتر'],['artists','🎤 هنرمندان'],['dna','🧬 DNA صدا'],['time','⏳ ماشین زمان'],['concerts','🎟️ کنسرت‌ها']];
  $('#country-detail').innerHTML=`
    <button class="btn btn-ghost btn-sm" onclick="showView('countries')">← بازگشت به کشورها</button>
    <div class="country-hero" style="margin-top:16px">
      <div class="ch-banner" style="background:linear-gradient(135deg,${c.c1},${c.c2})">
        <div class="flag">${c.flag}</div>
        <h1>${c.fa} <span style="font-size:17px;opacity:.85">${c.en}</span></h1>
        <p>${c.desc}</p>
        <div class="ch-stats">
          <div class="ch-stat"><b>${avgScore(c)}/100</b><span>امتیاز موزیک‌لند</span></div>
          <div class="ch-stat"><b>${c.tracks.length}</b><span>آهنگ برتر</span></div>
          <div class="ch-stat"><b>${c.artists.length}</b><span>هنرمند برتر</span></div>
          <div class="ch-stat"><b>${c.capital}</b><span>پایتخت</span></div>
          <div class="ch-stat"><b>${c.vibe}</b><span>وایب کشور</span></div>
        </div>
      </div>
    </div>
    <div class="tabs">${tabs.map(([id,label])=>`<button class="tab ${state.tab===id?'active':''}" data-tab="${id}">${label}</button>`).join('')}</div>
    <div class="tab-panel active" id="panel-body"></div>`;
  $$('#country-detail .tab').forEach(t=> t.addEventListener('click', ()=>{ state.tab=t.dataset.tab; renderCountryDetail(); }));
  const panel=$('#panel-body');
  if(state.tab==='tracks') panel.innerHTML=tracksHTML(c);
  else if(state.tab==='artists') panel.innerHTML=artistsHTML(c);
  else if(state.tab==='dna') panel.innerHTML=dnaHTML(c);
  else if(state.tab==='time'){ panel.innerHTML=timeHTML(c); bindTimeSlider(c); }
  else if(state.tab==='concerts') panel.innerHTML=concertsHTML(c);
}
function tracksHTML(c){
  return `<div class="track-list">${c.tracks.map((t,i)=>trackRow(t,c,i)).join('')}</div>
  <div class="phrase"><b>🗣️ عبارت موسیقی ${c.fa}:</b><br><b style="font-size:19px">${esc(c.phrase.t)}</b><p>${esc(c.phrase.m)} — هر بار که آهنگی از این کشور گوش می‌دی، این عبارت رو یاد می‌گیری!</p></div>`;
}
function artistsHTML(c){
  return `<div class="artist-grid">${c.artists.map(a=>`
    <div class="artist"><div class="avatar lg" style="${coverStyle(a.n)}">${esc(a.n[0])}</div>
    <h4>${esc(a.n)}</h4><p>${esc(a.g)}</p><p>🎧 ${a.l} شنونده ماهانه</p>
    <span class="score">امتیاز موزیک‌لند: ${a.s}</span></div>`).join('')}</div>`;
}
function radarPoints(d){ return Object.values(d).map((v,i)=>{ const a=(Math.PI*2*i/6)-Math.PI/2; return `${(100+Math.cos(a)*80*v/100).toFixed(1)},${(100+Math.sin(a)*80*v/100).toFixed(1)}`; }).join(' '); }
function topDNA(d){ const m={energy:'انرژی',dance:'رقص',acoustic:'آکوستیک',electronic:'الکترونیک',traditional:'سنتی',modern:'مدرن'}; return m[Object.entries(d).sort((a,b)=>b[1]-a[1])[0][0]]; }
function dnaHTML(c){
  const d=c.dna, labels={energy:'⚡ انرژی',dance:'💃 رقص',acoustic:'🎸 آکوستیک',electronic:'🎛️ الکترونیک',traditional:'🏺 سنتی',modern:'🚀 مدرن'};
  return `<div class="dna-wrap">
    <div class="dna-card"><h3 style="margin-bottom:14px">🧬 اثر انگشت صدای ${c.fa}</h3>
      <svg viewBox="0 0 200 200" style="width:100%;max-width:290px;display:block;margin:0 auto">
        <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="rgba(255,255,255,.15)"/>
        <polygon points="100,55 140,78 140,122 100,145 60,122 60,78" fill="none" stroke="rgba(255,255,255,.1)"/>
        <polygon points="${radarPoints(d)}" fill="rgba(236,72,153,.35)" stroke="#ec4899" stroke-width="2"/>
        ${Object.values(d).map((v,i)=>{ const a=(Math.PI*2*i/6)-Math.PI/2; return `<circle cx="${(100+Math.cos(a)*80*v/100).toFixed(1)}" cy="${(100+Math.sin(a)*80*v/100).toFixed(1)}" r="4" fill="#fff"/>`; }).join('')}
      </svg>
      <p style="color:var(--muted);font-size:12.5px;text-align:center;margin-top:10px">هرچه نقطه دورتر، آن ویژگی در موسیقی این کشور قوی‌تر است</p>
    </div>
    <div class="dna-card">${Object.entries(d).map(([k,v])=>`<div class="dna-row"><label>${labels[k]}</label><div class="bar"><i style="width:${v}%"></i></div><b>${v}</b></div>`).join('')}
      <p style="color:var(--muted);font-size:13.5px;line-height:1.9;margin-top:12px">💡 <b style="color:#fff">نوآوری موزیک‌لند:</b> DNA صدا به تو می‌گه هر کشور چه «شخصیتی» در موسیقی داره — ${c.fa} در «${topDNA(d)}» قوی‌ترینه.</p>
    </div></div>`;
}
function timeHTML(c){
  return `<div class="card">
    <h3>⏳ ماشین زمان موسیقی ${c.fa}</h3>
    <p style="color:var(--muted);margin:8px 0 18px;font-size:13.5px">اسلایدر رو بکش و به دهه‌های مختلف سفر کن!</p>
    <div style="display:flex;align-items:center;gap:16px;flex-wrap:wrap">
      <span class="decade-label" id="decade-label">${state.decade}s</span>
      <input type="range" class="time-slider" id="time-range" min="1950" max="2020" step="10" value="${state.decade}" style="flex:1;min-width:200px">
      <span style="color:var(--muted)">۱۹۵۰ ← ۲۰۲۰</span>
    </div>
    <div id="time-result" style="margin-top:18px"></div>
  </div>`;
}
function bindTimeSlider(c){
  const r=$('#time-range'); if(!r) return;
  const upd=()=>{ state.decade=+r.value; $('#decade-label').textContent=state.decade+'s'; renderTimeResult(c); };
  r.addEventListener('input',upd); upd();
}
function renderTimeResult(c){
  const dec2=state.decade;
  const near=[...c.tracks].sort((a,b)=>Math.abs(a.y-dec2)-Math.abs(b.y-dec2)).slice(0,3);
  const era=dec2<1970?'دوران طلایی سنتی':dec2<1990?'دوران طلایی پاپ':dec2<2010?'دوران دیجیتال':'دوران استریم و نسل Z';
  $('#time-result').innerHTML=`<p style="margin-bottom:12px">🎼 در دهه <b>${dec2}</b>، موسیقی ${c.fa} در اوج <b>${era}</b> بود. نزدیک‌ترین آهنگ‌ها:</p>
  <div class="track-list">${near.map(t=>trackRow(t,c,c.tracks.indexOf(t))).join('')}</div>`;
}
function concertsHTML(c){
  return `<div style="display:flex;flex-direction:column;gap:12px">${c.concerts.map(x=>`
    <div class="concert"><div class="concert-date">${esc(x.d.split(' ').slice(0,2).join(' '))}<small>${esc(x.d.split(' ').slice(2).join(' '))}</small></div>
    <div style="flex:1"><b>${esc(x.v)}</b><br><span style="color:var(--muted);font-size:12.5px">📍 ${esc(x.c)}</span></div>
    <button class="btn btn-ghost btn-sm" onclick="toast('🎟️ یادآوری کنسرت تنظیم شد!')">یادآوری</button></div>`).join('')}</div>
  <p style="color:var(--muted);font-size:12.5px;margin-top:14px">📡 <b style="color:#fff">رادار کنسرت موزیک‌لند:</b> کنسرت‌های نزدیک به تو رو خودکار پیدا می‌کنیم.</p>`;
}

// ---------- WORLD ----------
function renderWorld(){
  const artists=allArtists(), podium=artists.slice(0,3);
  const order=[podium[1],podium[0],podium[2]];
  $('#world-podium').innerHTML=order.map(a=>{
    const rank=a===podium[0]?1:a===podium[1]?2:3;
    return `<div class="podium-card ${rank===1?'first':''}">
      <div class="podium-rank">${rank===1?'🥇':rank===2?'🥈':'🥉'}</div>
      <div class="avatar lg" style="${coverStyle(a.n)}">${esc(a.n[0])}</div>
      <h3>${esc(a.n)}</h3><p style="color:var(--muted);font-size:12.5px">${a.country.flag} ${a.country.fa} • ${esc(a.g)}</p>
      <p style="margin-top:6px;font-size:13px">🎧 ${a.l} شنونده ماهانه</p>
      <span class="ml-badge" style="margin-top:10px;display:inline-block">امتیاز موزیک‌لند: ${a.s}</span>
    </div>`; }).join('');
  $('#world-leader').innerHTML=artists.slice(0,15).map((a,i)=>`
    <div class="leader-row" onclick="openCountry('${a.country.id}')">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      <div class="avatar" style="${coverStyle(a.n)}">${esc(a.n[0])}</div>
      <div class="info"><b>${esc(a.n)}</b><span>${a.country.flag} ${a.country.fa} • ${esc(a.g)} • ${a.l}</span></div>
      <span class="ml-badge">${a.s}</span>
    </div>`).join('');
  renderWorldTracks();
}
function renderWorldTracks(){
  let tracks=[...allTracks()].sort((a,b)=>b.score-a.score);
  if(state.worldPlatform!=='all'){ const k=state.worldPlatform; tracks.sort((a,b)=>b.s[k]-a.s[k]); }
  tracks=tracks.slice(0,12);
  state.worldQueue=tracks.map(t=>keyOf(t.country.id,t.t));
  $('#world-tracks').innerHTML=tracks.map((t,i)=>`
    <div class="track" data-trackkey="${esc(keyOf(t.country.id,t.t))}">
      <span class="rank ${i<3?'top':''}">${i+1}</span>
      <button class="play-btn" onclick="playWorldKey('${enc(keyOf(t.country.id,t.t))}')">▶</button>
      <div class="cover" style="${coverStyle(t.t)}">${t.country.flag}</div>
      <div class="track-info"><b>${esc(t.t)}</b><span>${esc(t.a)} • ${t.country.fa} • ${t.y}</span></div>
      <div class="scores">${platformBar('Spotify',t.s.sp,'#1db954')}${platformBar('Apple',t.s.ap,'#fa2d48')}${platformBar('SoundCloud',t.s.sc,'#ff7700')}${platformBar('Bandcamp',t.s.bc,'#629aa9')}</div>
      <span class="ml-badge">${t.score}</span>
    </div>`).join('');
}
$$('.chip[data-platform]').forEach(ch=> ch.addEventListener('click', ()=>{
  $$('.chip[data-platform]').forEach(x=>x.classList.remove('active')); ch.classList.add('active');
  state.worldPlatform=ch.dataset.platform; renderWorldTracks();
}));

// ---------- FUSION ----------
function renderFusion(){
  $('#fusion-a').innerHTML=COUNTRIES.map(c=>`<button class="pick ${state.fusionA===c.id?'sel':''}" onclick="pickFusion('A','${c.id}')"><span class="f">${c.flag}</span>${c.fa}</button>`).join('');
  $('#fusion-b').innerHTML=COUNTRIES.map(c=>`<button class="pick ${state.fusionB===c.id?'sel':''}" onclick="pickFusion('B','${c.id}')"><span class="f">${c.flag}</span>${c.fa}</button>`).join('');
  renderFusionResult();
}
function pickFusion(side,id){ if(side==='A') state.fusionA=id; else state.fusionB=id; renderFusion(); }
function renderFusionResult(){
  const A=COUNTRIES.find(c=>c.id===state.fusionA), B=COUNTRIES.find(c=>c.id===state.fusionB);
  if(!A||!B) return;
  const blend={}; Object.keys(A.dna).forEach(k=> blend[k]=Math.round((A.dna[k]+B.dna[k])/2));
  const mix=[{t:A.tracks[0],c:A},{t:B.tracks[0],c:B},{t:A.tracks[1],c:A},{t:B.tracks[1],c:B},{t:A.tracks[2],c:A},{t:B.tracks[2],c:B}].filter(x=>x.t);
  $('#fusion-result').innerHTML=`
    <div class="eyebrow">نتیجه آزمایشگاه فیوژن 🧪</div>
    <div class="fusion-name" style="margin-top:6px">${A.flag} ${A.fa} × ${B.flag} ${B.fa}</div>
    <p style="color:var(--muted);margin-top:8px;line-height:1.9">نام فیوژن: <b style="color:#fff">${A.en} × ${B.en}</b> — ترکیب «${topDNA(A.dna)}» ${A.fa} با «${topDNA(B.dna)}» ${B.fa}. این صدا قبلاً وجود نداشت؛ تو ساختیش! 🎉</p>
    <div class="dna-wrap" style="margin-top:18px">
      <div class="dna-card"><svg viewBox="0 0 200 200" style="width:100%;max-width:250px;display:block;margin:0 auto">
        <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="none" stroke="rgba(255,255,255,.15)"/>
        <polygon points="${radarPoints(blend)}" fill="rgba(124,58,237,.4)" stroke="#7c3aed" stroke-width="2"/></svg>
        <p style="text-align:center;color:var(--muted);font-size:12.5px;margin-top:8px">DNA فیوژن</p></div>
      <div>
        <h4 style="margin-bottom:10px">🎧 پلی‌لیست فیوژن (${mix.length} آهنگ)</h4>
        <div class="track-list">${mix.map(x=>trackRow(x.t,x.c,x.c.tracks.indexOf(x.t))).join('')}</div>
        <button class="btn btn-primary" style="margin-top:16px" onclick="saveFusionPlaylist()">💾 ذخیره به‌عنوان پلی‌لیست</button>
      </div>
    </div>`;
}
function saveFusionPlaylist(){
  const A=COUNTRIES.find(c=>c.id===state.fusionA), B=COUNTRIES.find(c=>c.id===state.fusionB);
  const keys=[keyOf(A.id,A.tracks[0].t),keyOf(B.id,B.tracks[0].t),keyOf(A.id,A.tracks[1].t),keyOf(B.id,B.tracks[1].t),keyOf(A.id,A.tracks[2].t),keyOf(B.id,B.tracks[2].t)];
  state.playlists.unshift({id:'pl'+Date.now(), name:`فیوژن ${A.fa} × ${B.fa}`, icon:'🧪', tracks:keys});
  save(); renderSidePlaylists(); toast('💾 پلی‌لیست فیوژن ساخته شد!');
}

// ---------- LIBRARY ----------
function renderPassport(){
  const level=Math.floor(state.xp/200)+1, inLevel=state.xp%200;
  const set=(id,v)=>{ const el=$('#'+id); if(el) el.textContent=v; };
  set('passport-xp', state.xp); set('passport-level', level);
  set('passport-countries', state.visited.length); set('passport-favs', state.favorites.length);
  const bar=$('#passport-xp-bar'); if(bar) bar.style.width=(inLevel/200*100)+'%';
  const stamps=$('#passport-stamps'); if(stamps) stamps.innerHTML=COUNTRIES.map(c=>`<div class="stamp ${state.visited.includes(c.id)?'got':''}" title="${c.fa}">${c.flag}</div>`).join('');
  set('side-xp', `سطح ${level} • ${state.xp} XP`);
  const badge=$('#lib-badge');
  if(badge){ const n=state.favorites.length; badge.style.display=n?'inline-block':'none'; badge.textContent=n; }
}
function renderLibrary(){
  renderPassport();
  $$('#lib-tabs .tab').forEach(t=> t.classList.toggle('active', t.dataset.ltab===state.libTab));
  const box=$('#lib-content'); if(!box) return;
  if(state.libTab==='favs'){
    const items=state.favorites.map(getByKey).filter(Boolean);
    box.innerHTML = items.length
      ? `<div class="track-list">${items.map(({t,c,idx})=>trackRow(t,c,idx)).join('')}</div>`
      : `<div class="empty">هنوز آهنگی رو دوست نداشتی 🤍<br>روی قلب آهنگ‌ها بزن تا اینجا ذخیره بشن</div>`;
  } else if(state.libTab==='history'){
    const items=state.history.map(getByKey).filter(Boolean);
    box.innerHTML = items.length
      ? `<div class="track-list">${items.map(({t,c,idx})=>trackRow(t,c,idx)).join('')}</div>`
      : `<div class="empty">هنوز چیزی پخش نکردی 🎧<br>یه آهنگ انتخاب کن تا اینجا ثبت بشه</div>`;
  } else {
    if(state.openPlaylistId){
      const pl=state.playlists.find(p=>p.id===state.openPlaylistId);
      if(!pl){ state.openPlaylistId=null; return renderLibrary(); }
      const items=pl.tracks.map(getByKey).filter(Boolean);
      box.innerHTML=`<button class="btn btn-ghost btn-sm" onclick="closePlaylistView()">← همه پلی‌لیست‌ها</button>
        <div class="section-head" style="margin-top:14px"><div><h2 style="font-size:20px">${pl.icon||'📋'} ${esc(pl.name)}</h2><p>${items.length} آهنگ</p></div>
        <button class="btn btn-primary btn-sm" onclick="playPlaylist('${pl.id}')">▶ پخش همه</button></div>
        <div class="track-list">${items.length?items.map(({t,c,idx})=>trackRow(t,c,idx)).join(''):'<div class="empty">این پلی‌لیست خالیه 📭</div>'}</div>`;
    } else {
      box.innerHTML = state.playlists.length
        ? `<div style="display:flex;flex-direction:column;gap:12px">${state.playlists.map(pl=>`
          <div class="pl-card">
            <div class="pl-ic" style="${coverStyle(pl.name)}">${pl.icon||'📋'}</div>
            <div style="flex:1;min-width:0"><h4>${esc(pl.name)}</h4><p>${pl.tracks.length} آهنگ</p></div>
            <button class="btn btn-primary btn-sm" onclick="openPlaylistView('${pl.id}')">باز کردن</button>
            <button class="mini-btn" onclick="deletePlaylist('${pl.id}')" title="حذف">🗑️</button>
          </div>`).join('')}</div>`
        : `<div class="empty">هنوز پلی‌لیستی نداری 📭<br>با دکمه «پلی‌لیست جدید» یه دونه بساز، یا از علامت ➕ کنار هر آهنگ، به پلی‌لیست اضافه کن</div>`;
    }
  }
}
$$('#lib-tabs .tab').forEach(t=> t.addEventListener('click', ()=>{
  state.libTab=t.dataset.ltab; state.openPlaylistId=null; renderLibrary();
}));
function closePlaylistView(){ state.openPlaylistId=null; renderLibrary(); }
function openPlaylistView(id){ state.openPlaylistId=id; renderLibrary(); }
function playPlaylist(id){ const pl=state.playlists.find(p=>p.id===id); if(pl&&pl.tracks.length) playKey(pl.tracks[0], pl.tracks); }
function deletePlaylist(id){
  const pl=state.playlists.find(p=>p.id===id);
  if(pl && confirm(`پلی‌لیست «${pl.name}» حذف شود؟`)){
    state.playlists=state.playlists.filter(p=>p.id!==id);
    if(state.openPlaylistId===id) state.openPlaylistId=null;
    save(); renderSidePlaylists(); renderLibrary(); toast('🗑️ پلی‌لیست حذف شد');
  }
}
function renderSidePlaylists(){
  const box=$('#side-playlists'); if(!box) return;
  box.innerHTML = state.playlists.length
    ? state.playlists.slice(0,8).map(pl=>`<button class="side-pl" onclick="openPlaylistFromSide('${pl.id}')"><span>${pl.icon||'📋'}</span> ${esc(pl.name)} <span class="cnt">${pl.tracks.length}</span></button>`).join('')
    : `<p class="side-empty">هنوز پلی‌لیستی نداری</p>`;
}
function openPlaylistFromSide(id){ state.libTab='playlists'; state.openPlaylistId=id; showView('library'); }

// ---------- PLAYLIST CREATION / ADD ----------
function openCreatePlaylist(){
  state.pendingAddKey=null;
  $('#playlist-modal-title').textContent='📋 پلی‌لیست جدید';
  $('#playlist-modal-body').innerHTML=`<p>یه اسم برای پلی‌لیست جدیدت انتخاب کن:</p>`;
  $('#new-playlist-name').value='';
  $('#playlist-modal').classList.add('open');
  setTimeout(()=> $('#new-playlist-name')?.focus(), 60);
}
function createPlaylistFromModal(){
  const name=($('#new-playlist-name').value||'').trim() || 'پلی‌لیست من';
  const pl={id:'pl'+Date.now(), name, icon:'📋', tracks: state.pendingAddKey?[state.pendingAddKey]:[]};
  state.playlists.unshift(pl); save(); renderSidePlaylists();
  closeModal('playlist-modal');
  toast(state.pendingAddKey ? `✅ آهنگ به «${name}» اضافه شد` : `✅ پلی‌لیست «${name}» ساخته شد`);
  state.pendingAddKey=null;
  if(state.view==='library') renderLibrary();
}
function addToPlaylistFlow(encodedKey){
  const key=dec(encodedKey); state.pendingAddKey=key;
  const g=getByKey(key);
  $('#playlist-modal-title').textContent='➕ افزودن به پلی‌لیست';
  $('#playlist-modal-body').innerHTML=`
    <p style="margin-bottom:12px">${g?`«${esc(g.t.t)}» — ${esc(g.t.a)}`:''}</p>` +
    (state.playlists.length
      ? state.playlists.map(pl=>`<button class="pl-pick" onclick="addKeyToPlaylist('${pl.id}')"><span>${pl.icon||'📋'}</span> ${esc(pl.name)} <span style="margin-inline-start:auto;color:var(--muted);font-size:12px">${pl.tracks.length} آهنگ</span></button>`).join('')
      : `<p style="font-size:13px">پلی‌لیستی نداری؛ پایین یه دونه بساز:</p>`);
  $('#playlist-modal').classList.add('open');
}
function addKeyToPlaylist(plId){
  const pl=state.playlists.find(p=>p.id===plId); if(!pl||!state.pendingAddKey) return;
  if(!pl.tracks.includes(state.pendingAddKey)){ pl.tracks.push(state.pendingAddKey); save(); toast(`✅ به «${pl.name}» اضافه شد`); }
  else toast('قبلاً تو این پلی‌لیست هست ℹ️');
  closeModal('playlist-modal'); state.pendingAddKey=null;
  if(state.view==='library'){ state.libTab='playlists'; renderLibrary(); }
}
$('#new-playlist-name').addEventListener('keydown', e=>{ if(e.key==='Enter') createPlaylistFromModal(); });

// ---------- PLAYER ----------
function playTrack(cid, idx, queue){
  const c=COUNTRIES.find(x=>x.id===cid); if(!c||!c.tracks[idx]) return;
  playKey(keyOf(cid,c.tracks[idx].t), queue);
}
function playWorldKey(encodedKey){ playKey(encodedKey, state.worldQueue||[]); }
function playByTitle(cid, encodedTitle){
  const title=dec(encodedTitle);
  const c=COUNTRIES.find(x=>x.id===cid); if(!c) return;
  const t=c.tracks.find(x=>x.t===title); if(!t) return;
  playKey(keyOf(cid,title));
}
function playKey(encodedKey, queue){
  const key = Array.isArray(queue) ? encodedKey : dec(encodedKey);
  const g=getByKey(key); if(!g) return;
  const {t,c}=g;
  if(state.current && state.current.key===key){ togglePlay(); return; }
  if(Array.isArray(queue)&&queue.length) state.queue=[...queue];
  else if(!state.queue.length || !state.queue.includes(key)) state.queue=c.tracks.map(x=>keyOf(c.id,x.t));
  state.current={key, t, country:c};
  state.duration=parseDur(t.d); state.progress=0; state.playing=true;
  state.history=[key, ...state.history.filter(k=>k!==key)].slice(0,20);
  save(); updatePlayerUI(); startTimer(); addXP(10);
  toast(`▶ در حال پخش: ${t.t} — ${t.a}`);
  if(state.view==='library') renderLibrary();
  syncPlayingUI();
}
function shufflePlay(){
  const tracks=allTracks();
  const t=tracks[Math.floor(Math.random()*tracks.length)];
  state.queue=tracks.map(x=>keyOf(x.country.id,x.t));
  playKey(keyOf(t.country.id,t.t), state.queue);
  toast('🎲 پخش شانسی!');
}
function parseDur(d){ const p=String(d).split(':').map(Number); return p.length===2?p[0]*60+p[1]:210; }
function fmtTime(s){ return Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0'); }
function startTimer(){
  clearInterval(state.timer);
  state.timer=setInterval(()=>{
    if(state.playing){ state.progress+=1; if(state.progress>=state.duration){ nextTrack(); return; } updateProgress(); }
  },1000);
}
function togglePlay(){
  if(!state.current){ toast('اول یه آهنگ انتخاب کن 🎵'); return; }
  state.playing=!state.playing; updatePlayerUI(); syncPlayingUI();
}
function stepTrack(dir){
  if(!state.current||!state.queue.length) return;
  let i=state.queue.indexOf(state.current.key);
  if(i<0) i=0;
  const n=state.queue[(i+dir+state.queue.length)%state.queue.length];
  playKey(n, state.queue);
}
function nextTrack(){ stepTrack(1); }
function prevTrack(){ stepTrack(-1); }
function updateProgress(){
  const r=$('#p-range'); if(r){ r.max=state.duration; r.value=state.progress; }
  const cur=$('#p-cur'), tot=$('#p-tot');
  if(cur) cur.textContent=fmtTime(state.progress);
  if(tot) tot.textContent=fmtTime(state.duration);
}
function updatePlayerUI(){
  const p=$('#player'); if(p) p.classList.toggle('playing', state.playing);
  if(state.current){
    $('#p-title').textContent=state.current.t.t;
    $('#p-artist').textContent=state.current.t.a+' • '+state.current.country.fa;
    const cov=$('#p-cover'); cov.style.cssText=coverStyle(state.current.t.t); cov.textContent=state.current.country.flag;
    $('#p-play').textContent=state.playing?'⏸':'▶';
    updateProgress();
  }
}
function syncPlayingUI(){
  $$('[data-trackkey]').forEach(row=>{
    const isCur = state.current && row.dataset.trackkey===state.current.key;
    row.classList.toggle('playing', !!isCur);
    const btn=row.querySelector('.play-btn'); if(btn) btn.textContent=(isCur&&state.playing)?'⏸':'▶';
  });
}
$('#p-play').addEventListener('click', togglePlay);
$('#p-next').addEventListener('click', nextTrack);
$('#p-prev').addEventListener('click', prevTrack);
$('#p-range').addEventListener('input', e=>{ state.progress=+e.target.value; updateProgress(); });

// ---------- FAVORITES / STORY ----------
function toggleFavKey(encodedKey){
  const key=dec(encodedKey); const g=getByKey(key); if(!g) return;
  if(state.favorites.includes(key)){ state.favorites=state.favorites.filter(k=>k!==key); toast('از علاقه‌مندی‌ها حذف شد'); }
  else { state.favorites.push(key); addXP(15); toast('❤️ به علاقه‌مندی‌ها اضافه شد! +۱۵ XP'); }
  save();
  const selVal = (window.CSS && CSS.escape) ? CSS.escape(key) : key.replace(/["\\]/g,'\\$&');
  $$(`[data-favkey="${selVal}"]`).forEach(b=>{
    b.classList.toggle('liked', state.favorites.includes(key));
    b.textContent = state.favorites.includes(key)?'❤️':'🤍';
  });
  if(state.view==='library') renderLibrary();
}
function showStory(encodedKey){
  const g=getByKey(dec(encodedKey)); if(!g) return;
  const {t,c}=g;
  $('#story-title').textContent=`📖 داستان «${t.t}»`;
  $('#story-body').innerHTML=`<p><b>${esc(t.a)}</b> • ${esc(t.al)} • ${t.y} • ${c.flag} ${c.fa}</p><p style="margin-top:10px">${esc(t.story)}</p>
  <p style="margin-top:12px">🎧 پخش: ${t.p} بار • امتیاز موزیک‌لند: <b style="color:#fff">${mlScore(t.s)}</b></p>
  <div style="margin-top:14px;display:flex;gap:8px;flex-wrap:wrap">${platformBar('Spotify',t.s.sp,'#1db954')}${platformBar('Apple',t.s.ap,'#fa2d48')}${platformBar('SoundCloud',t.s.sc,'#ff7700')}${platformBar('Bandcamp',t.s.bc,'#629aa9')}</div>`;
  $('#story-modal').classList.add('open');
}
function closeModal(id){ const m=$('#'+id); if(m) m.classList.remove('open'); }
$$('.modal-back').forEach(m=> m.addEventListener('click', e=>{ if(e.target===m) m.classList.remove('open'); }));

// ---------- ROULETTE ----------
function openRoulette(){
  $('#roulette-modal').classList.add('open');
  const flagEl=$('#roulette-flag'), nameEl=$('#roulette-name'), goBtn=$('#roulette-go');
  flagEl.classList.add('spin'); goBtn.style.display='none';
  let n=0, final=null;
  const iv=setInterval(()=>{
    const c=COUNTRIES[Math.floor(Math.random()*COUNTRIES.length)];
    flagEl.textContent=c.flag; nameEl.textContent=c.fa;
    if(++n>14){
      clearInterval(iv); flagEl.classList.remove('spin');
      final=COUNTRIES[Math.floor(Math.random()*COUNTRIES.length)];
      flagEl.textContent=final.flag; nameEl.textContent=final.fa+' — '+final.tracks[0].t;
      goBtn.onclick=()=>{ closeModal('roulette-modal'); openCountry(final.id); };
      goBtn.style.display='inline-flex';
    }
  },90);
}

// ---------- SEARCH ----------
function doSearch(q){
  q=q.trim().toLowerCase(); const box=$('#search-results'); if(!box) return;
  if(!q){ box.classList.remove('open'); return; }
  const cs=COUNTRIES.filter(c=> c.fa.includes(q)||c.en.toLowerCase().includes(q)).slice(0,4);
  const ts=allTracks().filter(t=> t.t.toLowerCase().includes(q)||t.a.toLowerCase().includes(q)).slice(0,5);
  const as=allArtists().filter(a=> a.n.toLowerCase().includes(q)).slice(0,4);
  let html='';
  cs.forEach(c=> html+=`<div class="sr-item" onclick="openCountry('${c.id}');document.getElementById('search-results').classList.remove('open')"><span style="font-size:22px">${c.flag}</span><div><b>${c.fa}</b><small>کشور • ${c.en}</small></div></div>`);
  ts.forEach(t=> html+=`<div class="sr-item" onclick="playByTitle('${t.country.id}','${enc(t.t)}');document.getElementById('search-results').classList.remove('open')"><span>🎵</span><div><b>${esc(t.t)}</b><small>${esc(t.a)} • ${t.country.fa}</small></div></div>`);
  as.forEach(a=> html+=`<div class="sr-item" onclick="openCountry('${a.country.id}');document.getElementById('search-results').classList.remove('open')"><span>🎤</span><div><b>${esc(a.n)}</b><small>هنرمند • ${a.country.fa}</small></div></div>`);
  box.innerHTML=html||`<div class="sr-item">چیزی پیدا نشد 😕</div>`;
  box.classList.add('open');
}
$('#global-search').addEventListener('input', e=> doSearch(e.target.value));
document.addEventListener('click', e=>{ if(!e.target.closest('.search-wrap')) $('#search-results')?.classList.remove('open'); });

// ---------- INIT ----------
save();
renderHome(); renderBrowse(); renderCountries(); renderSidePlaylists(); renderPassport(); renderLibrary(); renderFusion();
showView('home');
