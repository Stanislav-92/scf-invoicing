# SCF Invoicing — take-home

Invoice financing slice for a Supply Chain Finance platform (Nx + Angular 21, SignalStore, standalone components).

## Setup

```sh
npm install
```

## Run

```sh
npx nx serve demo
```

Open `http://localhost:4200` — the demo app renders `InvoiceListFeatureComponent`.

## Test

```sh
npx nx test domain
npx nx test invoicing-data-access
npx nx run-many -t test
```

Key tests: financing eligibility rule, store transitions (load, filters, request financing), mock mutation error codes.

## Libraries

```
libs/
  invoicing/
    domain/         @scf-invoicing/domain
    data-access/    @scf-invoicing/invoicing-data-access
    ui/             @scf-invoicing/invoicing-ui
    feature-list/   @scf-invoicing/invoicing-feature-list
  auth/
    data-access/    @scf-invoicing/auth-data-access
apps/demo/          shell app
```

Layer roles are described in [ARCHITECTURE.md](./ARCHITECTURE.md).

## Module boundaries

Each lib is tagged in `project.json`:

| Tag | Libraries |
|-----|-----------|
| `type:util` | `invoicing/domain` |
| `type:data-access` | `invoicing/data-access`, `auth/data-access` |
| `type:ui` | `invoicing/ui` |
| `type:feature` | `invoicing/feature-list` |

**Intended dependency rules**:

- `type:ui` → `type:util` only (no store, no HTTP)
- `type:data-access` → `type:util`
- `type:feature` → `type:data-access`, `type:ui`, `type:util`
- `type:util` → nothing

Tags are set in `project.json`, but **not enforced yet** — `eslint.config.mjs` still allows `* → *`, so e.g. `InvoiceRowComponent` importing `InvoiceStore` passes lint today. Tightening `depConstraints` to the rules above would make that an error.

Imports use the `@scf-invoicing/*` path aliases; public API is each lib's `src/index.ts`.

## State ownership

- **`AuthStore`** — current user and permissions. Cross-cutting; any feature can inject it.
- **`InvoiceStore`** — invoice list, filters, `filteredInvoices`, financing request/error. Owned by invoicing; used by `InvoiceListFeatureComponent`.

See [ARCHITECTURE.md](./ARCHITECTURE.md) for the reasoning.

## Other docs

- [ARCHITECTURE.md](./ARCHITECTURE.md) — layer split, state, zoneless, payments sharing
- [REVIEW.md](./REVIEW.md) — legacy component review + fixes
- [SECURITY.md](./SECURITY.md) — token storage, XSS, CSP, permissions
