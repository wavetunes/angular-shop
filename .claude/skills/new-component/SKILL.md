---
name: new-component
description: Scaffold a new Angular component for ng-shop-3 following project conventions (standalone, Angular Material, isPlatformBrowser guard for browser-only APIs). Use whenever asked to create/add/scaffold a new component, page, or dialog in this repo.
---

# Scaffolding a new component in ng-shop-3

This project has no `ng generate` script wired up and components are hand-written to a
consistent shape. Follow the patterns below rather than relying on default CLI schematics output.

## 1. Decide where it lives

- `src/app/components/<name>/` — shared/reusable UI (navbar, sidebar, dialogs, banners).
- `src/app/pages/<name>/` — routed pages. If it's a page, also add it to `src/app/app.routes.ts`
  (and `app.routes.server.ts` if it needs a non-default `RenderMode`).

Each component gets its own folder with four files: `<name>.ts`, `<name>.html`, `<name>.scss`,
`<name>.spec.ts`. Use kebab-case for the folder/file names and PascalCase for the class name
(no `Component` suffix, matching existing code — e.g. `AdBanner`, `Navbar`, `ConfirmDialog`).

## 2. Component class shape

- Standalone component: no NgModule, use the `imports: [...]` array in `@Component`.
- Selector prefix is `app-` (see `angular.json` → `projects.*.prefix`).
- `styleUrl` (singular), `templateUrl` — always separate files, never inline template/styles.
- Inject dependencies via constructor DI (this codebase does not use the `inject()` function) —
  see `Navbar`, `ConfirmDialog`.
- Expose derived state as plain getters (e.g. `get totalItems()`) rather than manual subscriptions
  where possible — see `Navbar`.
- Prefer `signal()` for local reactive state that the template reads (see `AdBanner.dismissed`).

Minimal skeleton:

```ts
import { Component } from '@angular/core';

@Component({
  selector: 'app-my-thing',
  imports: [],
  templateUrl: './my-thing.html',
  styleUrl: './my-thing.scss',
})
export class MyThing {}
```

## 3. Angular Material

Use Material modules/components for interactive UI elements (buttons, icons, dialogs, form
fields) instead of hand-rolled markup, importing only what's used:

```ts
import { MatIconModule } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';
```

For a modal/confirmation flow, follow `ConfirmDialog`: import `MatDialogModule`, inject
`MatDialogRef<YourDialog>` and `@Inject(MAT_DIALOG_DATA) public data: YourDialogData`, and close
with a typed result (`dialogRef.close(true/false)`).

In SCSS, prefer Material system tokens over hardcoded colors, e.g. `var(--mat-sys-outline)`,
`var(--mat-sys-surface-container-low)`, `var(--mat-sys-on-surface-variant)` — see
`ad-banner.scss`.

## 4. The isPlatformBrowser guard (mandatory for browser-only APIs)

Any component or service that touches `localStorage`, `sessionStorage`, `window`, `document`, etc.
must guard those calls because the app runs under SSR (Node) as well as the browser. Follow the
exact pattern used in `AdBanner` and `AuthService`:

```ts
import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';

@Component({ /* ... */ })
export class MyThing {
  private storageKey = 'myThingDismissed';
  private isBrowser: boolean;

  dismissed = signal(false);

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.dismissed.set(this.isBrowser && sessionStorage.getItem(this.storageKey) === 'true');
  }

  dismiss() {
    this.dismissed.set(true);
    if (this.isBrowser) {
      sessionStorage.setItem(this.storageKey, 'true');
    }
  }
}
```

Rules of thumb:
- Inject `PLATFORM_ID` and compute `isBrowser` once in the constructor; don't call
  `isPlatformBrowser` repeatedly.
- Never call storage/`window`/`document` APIs unconditionally at class field-initializer or
  module scope — only inside methods/constructor, gated by `this.isBrowser`.
- Reads should short-circuit to a safe default on the server (`false`, `null`, `[]`, etc.), not
  throw.

## 5. Spec file

Every component gets a `.spec.ts` using `TestBed` + `ComponentFixture`, following the existing
shape (see `ad-banner.spec.ts` or any `pages/*/*.spec.ts`):

```ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyThing } from './my-thing';

describe('MyThing', () => {
  let component: MyThing;
  let fixture: ComponentFixture<MyThing>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyThing],
    }).compileComponents();

    fixture = TestBed.createComponent(MyThing);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
```

Add one test per behavior beyond creation (e.g. dismiss-and-persist in `ad-banner.spec.ts`), not a
suite of speculative edge cases.

## 6. After scaffolding

- If it's a page, wire it into `app.routes.ts` (and `app.routes.server.ts` for render mode).
- If it needs cart/favorites/auth state, inject the relevant service from `src/app/services/`
  rather than duplicating state locally.
- Run `npx ng test -- src/app/<path-to-spec>` to confirm the new spec passes.
