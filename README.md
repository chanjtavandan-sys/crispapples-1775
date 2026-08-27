https://crispap-t7eqgom-preview-4200.runable.site/

# sandbox-app-template

Monorepo: Bun workspaces + Turborepo.

## Commands

The root `package.json` scripts are the external contract — deployment and tooling only ever
call these named verbs. Never rename or remove them; their internals are free to change.

| Command | Purpose |
| --- | --- |
| `bun run dev` / `dev:desktop` / `dev:mobile` | Start dev server per platform |
| `bun run build` | Build all packages |
| `bun run start` | Start (or restart) the production server under pm2 (idempotent) |
| `bun run stop` | Stop the production server |
| `bun run lint` | Releases + conventions + oxlint |
| `bun run typecheck` | Typecheck all packages |
| `bun run db:generate` / `db:migrate` / `db:push` | Database workflows |

Fixed conventions the contract relies on: server listens on `$PORT` (default `4200`), health
endpoint at `/api/health`, secrets in the root `.env`, pm2 app name `web-app`.

Scripts prefixed `internal:` are template maintenance helpers, not part of the contract.

## Project Structure

```
.env                         Secrets (gitignored), loaded via Vite's loadEnv
packages/
  web/                       Unified server (API + web frontend via Vite)
    vite.config.ts           Vite 7 config — loads .env, sets port, registers plugins
    index.html               Frontend HTML entry
    vite/__plugins/
      hono-dev-plugin.ts     Intercepts /api/* in dev, forwards to Hono via SSR
      runable-analytics-plugin.ts
    src/
      api/
        __core/
          app.ts             oRPC base + createApp() Hono mount (/api/rpc/*, /api/health) — core, do not edit
        routes/              Feature routers, one file per feature (max 500 lines each)
        index.ts             Composes feature routers + AppRouter export
        database/
          __client.ts        Database client (Turso/LibSQL) — template-managed
          index.ts           Re-exports db from __client
          schema.ts          Drizzle schema
      web/
        __main.tsx           Bootstrap (mount + Router) — template-managed
        main.tsx             Entry (composition only)
        app.tsx              Root component + Wouter routing
        pages/               Page components
        queries/             Query/mutation options (one file per feature)
        components/          UI components
        hooks/
          use-desktop.ts     Desktop detection
        lib/
          api.ts             Typed API client (oRPC + TanStack Query utils)
          desktop.ts         Electron API types
          utils.ts           Shared utilities
        styles.css           Tailwind CSS entry
  mobile/                    Expo + React Native + expo-router (thin client, no server/db)
    app/                     File-based routing
      (tabs)/                Default themed tab navigator + screens
    constants/theme.ts       Color tokens (light/dark) + Fonts — recolor to brand
    hooks/                   use-colors, use-color-scheme (+ .web)
    queries/                 Data hooks (useX), one file per feature
    lib/
      api.ts                 Typed API client (oRPC → @template/web)
  desktop/                   Electron shell (loads web app from server)
    electron/
      main.ts                Editable main process (window, lifecycle) + managed deep-link attach
      ipc.ts                 Starter IPC handlers (dialog/fs/notification/window) — editable
      preload.ts             contextBridge API + managed-auth bridge
    vite.config.ts           Vite config
```

## Environment Variables

Secrets and credentials live in `.env` at the project root (gitignored). Vite's `loadEnv` loads them into `process.env` at dev/build time (configured in `packages/web/vite.config.ts`). In API code (Hono), use `process.env.YOUR_VAR`. In browser code, only `VITE_`-prefixed vars are exposed via `import.meta.env.VITE_YOUR_VAR`. Drizzle scripts use `bun --env-file=../../.env` to load env vars directly.

## Desktop UI

The desktop app has no separate renderer by default. It loads the web app from `packages/web`; desktop-specific UI should live in `packages/web/src/web/` and be gated with `useDesktop()` / `window.electronAPI`. Keep `packages/desktop` for Electron window setup, menus/tray/shortcuts, IPC handlers, native OS APIs, and packaging. Only add a separate desktop renderer when the product intentionally needs a different desktop-only UI architecture.


# 🍎 Himachal Orchard Management System (HOMS)

A highly scalable, online-first Monorepo application built to manage day-to-day operations, harvest tracking, supply chain logistics, and expense ledgers for our family-owned fruit orchard in Himachal Pradesh( shimla ).

## 🏔️ Project Overview

Managing an orchard in the hilly terrains of Himachal comes with unique challenges, such as frequent network drops and complex supply chain tracking (Mandi vs. Cold Storage). This application solves these problems by providing:
- **Online-First Data Sync:** Powered by Turso/LibSQL to work seamlessly during network blackouts in the mountains.
- **Cross-Platform Accessibility:** Desktop client for the office workspace, Web app for remote monitoring, and an Expo Mobile client for on-field workers tracking harvest updates directly from the orchard blocks.


## 🌾 Orchard Business Modules

### 1. 📦 Harvest & Inventory Tracker (`packages/web/src/api/routes/harvest.ts`)

- Tracks total yield (in boxes/petis/crates) across different orchard blocks.
- Categorizes fruit varieties: *Royal Delicious, Red Velox, Gala, Golden Delicious, and Granny Smith*.
- Grades quality dynamically (Grade A, B, C) based on size and color uniformity.
- Other fruits includng their different variety : * Pear, Kiwi, Persimons, Peaches, Apricots, and Dryed fruits *.

### 2. 💸 Expense & Mandi Ledger (`packages/web/src/api/routes/finance.ts`)
- **Input Costs:** Logs expenses for fertilizers, winter pruning, anti-hail nets, bee boxes, and labor wages.
- **Logistics:** Tracks transportation costs from Himachal to major Mandis (e.g., Dhalli, Parwanoo, Azadpur).
- **Sales Record:** Monitors gross and net returns per batch sold through commission agents (Arhtiyas).

### 3. ❄️ Cold Storage Logistics (`packages/web/src/api/routes/storage.ts`)
- Manages inventory moved to Controlled Atmosphere (CA) stores to capture better off-season pricing (March–May).

---

## Future Roadmap
- [ ] **Weather & Frost Alerts:** Integration with local agro-meteorological APIs for Himachal to alert staff about unexpected snowfall, frost, or hailstorms.
- [ ] **QR Code Labeling:** Generating QR codes for apple boxes to scan and trace individual batches back to the exact block of the orchard.

bun run db:migrate     # Run migrations
```
<img width="1920" height="1140" alt="Screenshot 2026-08-28 004512" src="https://github.com/user-attachments/assets/c9af6e19-1c90-46d6-892f-de54e7ad5442" />
<img width="1920" height="1140" alt="Screenshot 2026-08-28 004452" src="https://github.com/user-attachments/assets/99823379-c9cf-446a-81c9-22abade22fd3" />
<img width="1920" height="1140" alt="Screenshot 2026-08-28 004402" src="https://github.com/user-attachments/assets/4b264c29-d9d7-4c5d-be56-bb6793ac7e66" />
<img width="1920" height="1140" alt="Screenshot 2026-08-28 004319" src="https://github.com/user-attachments/assets/3b126284-2b57-4c16-a9eb-c927e4cf35f9" />
