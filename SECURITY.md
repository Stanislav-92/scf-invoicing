# Security

## 1. Where should the access token live?

`localStorage` is easy but any XSS can steal it. In-memory is safer for a short-lived access token but is lost on full page reload. HttpOnly cookies hide the token from JavaScript, but need CSRF protection.

For fintech: access token in memory, refresh token in an HttpOnly + Secure + SameSite cookie. Never put tokens in URLs — the legacy component passes JWT as a query param, which leaks via browser history and server logs.

## 2. XSS despite Angular interpolation

Angular escapes `{{ }}` by default. XSS still gets in via:

1. **`[innerHTML]` on user data** — e.g. legacy `[innerHTML]="inv.supplierName"`. If `supplierName` contains `<script>`, the browser may run it. Fix: use `{{ inv.supplierName }}` so Angular shows plain text only.
2. **Unsafe URLs in `[href]` / `[src]`** — e.g. `javascript:...`. Fix: validate URLs, allow only `https:` or relative paths.

## 3. Starting CSP

CSP is a browser rule: only load scripts, API calls, and images from hosts we trust.

**Starting CSP for this app:**

```
script-src 'self';
connect-src 'self' https://api.scf.example;
img-src 'self';
frame-ancestors 'none';
```

- `script-src 'self'` — JS only from our app
- `connect-src` — API calls only to our backend
- `img-src 'self'` — images only from our app
- `frame-ancestors 'none'` — other sites cannot put our app in an iframe

**What usually breaks:** inline scripts, analytics/chat widgets, fonts from a CDN, dev hot-reload.

**Rollout without breaking prod:**

1. First send `Content-Security-Policy-Report-Only` with the same rules — the browser reports violations in the console but does **not** block anything. Prod keeps working.
2. Fix whatever gets reported (add allowed hosts or remove the dependency).
3. Replace report-only with `Content-Security-Policy` — now the browser actually blocks violations.

## 4. Frontend permissions are UX, not security

Hiding the Finance button is usability. Anyone can call the API directly. Only the backend enforces `supplier:financing` and invoice state.

Keep FE in sync: permissions come from the server, FE mirrors them for UX, backend rejects unauthorized calls (`FORBIDDEN` in our union).

## 5. Two OWASP Top 10 items most relevant here

**Broken Access Control** — legacy financing checks invoice status only, not `supplier:financing`. The mutation must be authorized server-side.

**Cross-Site Scripting (XSS)** — if a hacker puts a script inside `supplierName` and the legacy template uses `[innerHTML]`, that script runs in the user's browser. It can then read a JWT from `localStorage` or the URL and send it to the attacker — the attacker is logged in as the user.
