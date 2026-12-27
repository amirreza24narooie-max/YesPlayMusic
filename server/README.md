# MusicLand Host (API + static server)

Zero-dependency Node.js server. Serves the web app from `../music-land`
and a JSON REST API under `/api`.

## Run locally

```bash
cd server
npm start            # PORT=8000 by default
```

Open http://localhost:8000 — the app auto-detects the API at `/api/health`.
If the API is unreachable (e.g. static hosting only), the app transparently
falls back to local-only mode (localStorage accounts), so nothing breaks.

## Environment variables

| Variable | Default | Purpose |
|---|---|---|
| `PORT` | `8000` | Listen port |
| `JWT_SECRET` | `dev-secret-change-me` | **Set a long random value in production** |
| `ADMIN_PASSWORD` | `MusicLand@Admin` | Admin panel password (**change it!**) |
| `KAVENEGAR_API_KEY` | — | Enables real SMS OTP via Kavenegar (`MusicLandVerify` template) |
| `ALLOW_DEV_OTP=1` | on outside production | Includes the OTP code in API responses for local testing. **Never enable in production with real users.** |
| `NODE_ENV=production` | — | Disables dev OTP echo |
| `DB_PATH` | `./db.json` | JSON database file |

## API

- `GET  /api/health`
- `POST /api/auth/otp/request` `{contact, purpose}` — phone OTP (2 min expiry, 5 attempts)
- `POST /api/auth/register` `{name, contact, password, code?}` — phone requires OTP, email does not
- `POST /api/auth/login` `{contact, password}` — phone: password ok → `{otpRequired:true}`; email: token directly
- `POST /api/auth/login/verify` `{contact, code}`
- `POST /api/auth/admin/login` `{contact, password}`
- `GET  /api/me` (Bearer) · `GET/POST /api/me/data` (Bearer) — per-user synced data blob
  (favorites, playlists, XP, history, following, stats)
- `GET  /api/admin/users` (admin Bearer) · `DELETE /api/admin/users/:id` (admin Bearer)

Passwords are hashed with PBKDF2-SHA256. OTP codes are stored hashed (SHA-256+salt).
Tokens are HMAC-SHA256 signed (JWT-shaped), 30-day expiry.

## Deploy anywhere Node runs

Any Node ≥18 host works (Render, Railway, a VPS, Docker…). Typical setup:

1. Set `JWT_SECRET`, `ADMIN_PASSWORD`, and (for real SMS) `KAVENEGAR_API_KEY`.
2. Set `NODE_ENV=production` so dev OTP codes are never echoed.
3. Run `node server.js` — it serves the app and API from the same origin.

For real SMS with Kavenegar: create a verify template named `MusicLandVerify`
with a single `%token` placeholder, approve it, then set `KAVENEGAR_API_KEY`.
