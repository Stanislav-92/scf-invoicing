# Code Review: legacy `invoice-list.component.ts`

## Summary

This component mixes UI, HTTP, auth, and business rules in one place. It uses unsafe patterns (token in URL, `innerHTML`), weak typing (`any`), and UI-only permission checks. I would not merge this without fixing the security issues first.

## Findings

### Blockers (must fix before merge)

1. **JWT in query string** — `get('.../invoices?token=' + token)` puts the access token in the URL. It ends up in browser history, server access logs, and possibly the `Referer` header. Tokens must go in the `Authorization` header (e.g. via `HttpInterceptor`), not in the URL.

2. **`[innerHTML]` on user data** — `[innerHTML]="inv.supplierName"` bypasses Angular sanitization for interpolation. If `supplierName` contains HTML/script, the browser may execute it (XSS). Use `{{ inv.supplierName }}` instead.

### Major

3. **No permission check for financing** - The Finance button only checks `inv.status == 'APPROVED'`. The task requires `supplier:financing` permission. UI-only checks are not enough; the action path must also enforce this (store/service + backend).

4. **`any` everywhere** - `invoices: any[]`, `res: any`, `inv: any` removes compile-time safety. Status transitions and API shapes should be typed (e.g. `Invoice`, union result types).

5. **Reload via `ngOnInit()` after finance** - `finance()` calls `this.ngOnInit()` to refresh the list. That re-runs the full load flow, duplicates logic, and is fragile. Update local state or refetch through a dedicated store method instead.

6. **HTTP directly in the component** - Hard to test, reuse, or swap for mocks. Data loading and mutations belong in a data-access layer / store / services.

### Minor / cleanup

7. **Legacy template syntax** - `*ngIf` / `*ngFor` instead of built-in control flow (`@if`, `@for`).

8. **`==` instead of `===`** for status comparison.

## Suggested fix order

1. Remove token from URL; send JWT via `Authorization` header.
2. Replace `innerHTML` with interpolation.
3. Add typed models and move HTTP to store/data-access/service.
4. Enforce financing permission in store + keep UI guard for UX.
5. Replace `ngOnInit()` reload with explicit state update.

## Top 2 fixes (with code)

### Fix 1: Stop putting JWT in the URL

**Problem:** Token is appended to the query string and leaks via logs/history.

**Before:**

    const token = localStorage.getItem('jwt');
    this.http.get('https://api.scf.example/invoices?token=' + token)

**After:**

    // Component — clean URL, no token here
    this.http.get<InvoicesResponse>('https://api.scf.example/invoices')

    // auth.interceptor.ts — token added once for all requests
    export const authInterceptor: HttpInterceptorFn = (req, next) => {
      const token = localStorage.getItem('jwt');
      if (!token) return next(req);

      return next(
        req.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      );
    };

### Fix 2: Remove XSS risk from `innerHTML`

**Problem:** `innerHTML` renders raw HTML from API data.

**Before:**

    <span [innerHTML]="inv.supplierName"></span>

**After:**

    <span>{{ inv.supplierName }}</span>
