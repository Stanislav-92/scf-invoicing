# Architecture

## 1. Why domain / data-access / feature / ui?

- **`domain`** — types and pure rules (`Invoice`, `canRequestFinancing`). No Angular, no API.
- **`data-access`** — loads and updates data (`InvoiceStore`: list, filters, `requestFinancing`).
- **`ui`** — dumb components (`InvoiceRow`, `InvoiceFilters`): inputs in, events out, no store.
- **`feature`** — smart container (`InvoiceListFeatureComponent`): wires store + ui + `AuthStore`.

`feature` imports the rest. `ui` and `data-access` import only `domain`.

**Bug the `ui imports no services` rule prevents:** if `InvoiceRowComponent` injected `InvoiceStore`, it could call `requestFinancing()` without the permission check in the feature. Here the row only gets inputs/outputs; the feature decides when financing is allowed.

## 2. Global store vs SignalStore vs local signal

- **Global store** — cross-cutting state many features need (user, permissions). Here: `AuthStore` (`providedIn: 'root'`).
- **Feature SignalStore** — state one bounded context owns (list, filters, request status). Here: `InvoiceStore`.
- **Local signal** — UI-only state that dies with the component (dropdown open, etc.).

Teams usually get it wrong by putting invoice list/filters in global NgRx, or burying user/permissions inside `InvoiceStore` so other domains cannot reuse auth.

## 3. Zoneless

This slice is already zoneless-ready: SignalStore, `computed()` for filtered list, `OnPush`, signal inputs.

In a legacy app, what breaks is code that mutates fields inside `subscribe`, `setTimeout`, or third-party callbacks and expects Angular to re-render automatically. Find those with search for `.subscribe(`, `setTimeout`, `NgZone`, and default-CD components; fix by moving state to signals/stores and using `OnPush`.

## 4. Payments needs supplier + invoice data

Put **types** in `domain` libs — only interfaces/types, no stores, no HTTP, no imports from other project libs. Each feature has its own `data-access` and calls its own API. Features never import each other's stores.

- **Supplier identity** → `AuthStore`
- **Invoice fields for a payment** → `payments/data-access` calls its own API; map to types in `payments/domain`
- **Shared primitives** (`Money`, `SupplierId`) → `shared/domain`
- **Invoice-specific types** → `invoicing/domain`

`payments → invoicing/domain` (type only, one way) is fine. `payments → invoicing/data-access` is not - that couples to another feature's state.
