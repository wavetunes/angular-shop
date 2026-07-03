# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm start            # ng serve — dev server at http://localhost:4200
npm run build        # ng build — production build to dist/
npm run watch        # ng build --watch --configuration development
npm test             # ng test — runs unit tests via the Vitest builder (@angular/build:unit-test)
```

There is no lint script configured. Prettier is configured (`.prettierrc`: single quotes, printWidth 100, `angular` parser for `*.html`) but not wired to an npm script — run `npx prettier --write .` directly if formatting is needed.

To run a single test file, pass a path filter to the underlying Vitest runner, e.g.:
```bash
npx ng test -- src/app/services/cart.spec.ts
```

To run the SSR-built server directly (after `npm run build`):
```bash
node dist/ng-shop-3/server/server.mjs
```

## Architecture

This is an Angular 21 app (standalone components, no NgModules) scaffolded by Angular CLI, with SSR enabled via `@angular/ssr`. It's a storefront ("ng-shop-3") backed entirely by the public **dummyjson.com** API — there is no first-party backend; `ProductService` and part of `AuthService` call `https://dummyjson.com` directly from the client/server.

### App structure (`src/app/`)
- `pages/` — one folder per route (home, catalog, product-detail, cart, checkout, favorites, login, register). Each has a `.ts` component, `.html`, `.scss`, and `.spec.ts`.
- `components/` — shared UI: `navbar`, `sidebar`, `confirm-dialog` (an Angular Material dialog used to confirm cart/favorites actions).
- `services/` — all app state lives here as singleton (`providedIn: 'root'`) services rather than NgRx or a similar store:
  - `ProductService` — thin HTTP wrapper around dummyjson.com endpoints (products, categories, search, pagination via `limit`/`skip`).
  - `CartService` — in-memory array of `CartItem[]` (extends `Product` with `quantity`). Not persisted to storage or a backend; state resets on reload.
  - `FavoritesService` — same in-memory pattern as cart, but persisted to `localStorage` under `favorites`.
  - `AuthService` — hybrid auth: registration/login of locally-created accounts is stored in `localStorage` (`registeredUsers`), checked first on login; if no local match, falls back to a real POST to dummyjson's `/auth/login`. Current session persisted to `localStorage` under `currentUser`.
- `models/` — plain interfaces (`Product`, `CartItem`, `Category`, `User`, `RegisteredUser`). No classes/validation logic.
- `app.routes.ts` — client route table. `app.routes.server.ts` — SSR route table (currently prerenders everything via `RenderMode.Prerender`).
- `app.config.ts` / `app.config.server.ts` — DI providers; server config merges browser config with SSR-specific providers (`provideServerRendering`).

### SSR / platform-awareness
Services that touch `localStorage` (`AuthService`, `FavoritesService`) inject `PLATFORM_ID` and guard all storage access with `isPlatformBrowser`, since the app runs both in Node (SSR) and the browser. Any new service that touches browser-only APIs must follow this same guard pattern. `src/server.ts` is the Express entry point used for SSR rendering and static asset serving in production (default port 4000, overridable via `PORT`).

### State management pattern
No global store — components inject services via constructor DI and call plain methods/getters (e.g. `cartService.getTotalCount()`), often exposed as component getters (see `Navbar`). Change detection is triggered manually in places via `ChangeDetectorRef.detectChanges()` (see `Catalog`) rather than relying purely on signals/async pipe, so when modifying components with async data loading, check whether `cdr.detectChanges()` calls need to be preserved.

### Routing conventions
Catalog supports three URL shapes handled by the same `Catalog` component: `/catalog`, `/catalog/:slug` (category filter), and query params `?q=` (search) / `?page=` (pagination) — see `catalog.ts` for how `combineLatest([paramMap, queryParamMap])` drives `loadProducts()`.

### UI library
Angular Material (`@angular/material`, `@angular/cdk`) is used for dialogs (`MatDialog`) and buttons; animations are provided via `provideAnimationsAsync()`.
