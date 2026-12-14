# Trips Auth: Next.js Authentication Assignment

Login, sessions, roles, protected pages and a mock MFA screen, built with Next.js 14 (App Router), TypeScript, `jose` (JWT), `bcryptjs`, React Hook Form and Zod.

## Run it

```bash
npm install
cp .env.example .env.local     # then set JWT_SECRET to a long random string
npm run dev                    # http://localhost:3000
```

## Demo accounts

| Email | Password | Role |
|---|---|---|
| traveller@example.com | traveller123 | traveller |
| agent@example.com | agent123 | agent |
| admin@example.com | admin123 | admin |

MFA code for everyone: `123456` (3 attempts, 30 s resend timer).

## Which role can open which page

| Page | traveller | agent | admin |
|---|:---:|:---:|:---:|
| `/my-trips` | yes | yes | yes |
| `/agent` | 403 | yes | yes |
| `/admin` | 403 | 403 | yes |
| Not logged in | redirect to `/login?from=...` and return after login |
| Unknown URL | 404 page |

The map lives in one place: `src/lib/access.ts`.

## Assignment A: Login and session

- `data/users.ts`: small users list with **bcrypt-hashed** passwords and a `role` field.
- `POST /api/login`: checks the hash, then sets a **signed JWT** in a cookie that is `HttpOnly`, `Secure` (in production) and `SameSite=Lax`. The secret is in `.env.local`.
- `POST /api/logout` clears the cookie. `GET /api/me` returns the current user (401 if not logged in).
- Login form uses React Hook Form + Zod. The header shows the user's name, role and a Logout button.

## Assignment B: Roles, protected pages and MFA

Three layers, as taught in class:

1. **UI hides what you cannot use** (`components/Header.tsx`). Nice for UX, not security.
2. **Route check before the page loads** (`src/middleware.ts`). No session: redirect to `/login`, remembering the page. Wrong role: HTTP 403.
3. **Every page and data call re-checks the session on the server** (`requirePage()` in `lib/auth.ts`, and `/api/trips`). The role always comes from the verified token, never from the browser.

Mock MFA: after the password step the cookie holds `mfa: false`. `/mfa` takes a 6-digit code (`123456`), allows 3 attempts, shows attempts left and a resend timer. Only a correct code issues a new token with `mfa: true`.

## Stretch goals

- Done: auto-logout when the token expires (`components/AutoLogout.tsx`).
- Not done: "Login with GitHub" via Auth.js, refresh-token flow.

## How to test (Incognito)

1. Open an Incognito window, visit `/admin`. You are sent to `/login?from=/admin`.
2. Log in as `traveller@example.com`, enter `123456`. You land on `/admin` and see the 403 page. `/my-trips` works.
3. DevTools > Application > Cookies: the `session` cookie shows **HttpOnly** (and **Secure** when served over HTTPS).
4. In the Console, `document.cookie` does not show the session cookie.
5. Repeat with the agent and admin accounts.
