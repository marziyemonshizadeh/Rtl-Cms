# AGENTS.md
      <!-- // npx json-server --watch db.json --port 3000 -->

## Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **State**: Redux Toolkit
- **Routing**: React Router v6
- **API**: Axios + json-server (local dev backend at `http://localhost:3000`)
- **Forms**: React Hook Form
- **Charts**: Recharts
- **UI Notifications**: React Toastify

## Key Commands
- `npm run dev` — start Vite dev server (port 5173)
- `npm run build` — typecheck + build (run before committing)
- `npm run lint` — ESLint with max-warnings 0 (must pass)
- `npm run docker:dev` — run app + json-server in Docker
- `npm run docker:lint` — lint inside the running app container
- `npm run docker:build` — typecheck + build inside the running app container
- `npm run docker:dev:down` — stop Docker services

## Verification Order
Always run in this order before committing:
1. `npm run lint` (catches style + type errors via ESLint)
2. `npm run build` (includes TypeScript check + Vite build)

No test suite exists.

## Architecture Notes
- **RTL layout**: App uses `dir="rtl"` for right-to-left UI
- **Themes**: Dark mode uses localStorage `IsDarkMood`, state `darkmode.isDarkmode`, and `src/redux/slices/themeSlice.ts`. Palette selection uses localStorage `theme`, state `theme.current`, and `src/redux/store/theme.ts`. App synchronizes both preferences; preserve this behavior.
- **Redux store**: `src/redux/store.ts` assembles feature-local slices and both theme reducers. Typed hooks are in `src/redux/hooks.ts`; `src/redux/notifications.ts` owns mutation toasts, with one ToastContainer in App.
- **Pages structure**: `src/pages/Products/`, `Users/`, `Comments/`, `Orders/`, and `Discounts/` contain Page/List, `api/`, and `store/` modules. Preserve the current folders. Dashboard code remains in `src/pages/home/home.tsx`, with fixtures in `src/datas.ts`.
- **Models/forms**: Product and User models/validation live in `AddProduct/Models`, `AddProduct/Validation`, `AddUser/Models`, and `AddUser/Validation`. Other feature models live in their page's `models/`. Only Products supports creation; AddUser is the existing edit form.
- **Components**: Shared forms/tables are under `components/@base/`, primitives under `components/ui/`, and the shell under `components/layout/`. Active edit/delete/details wrappers remain in `components/Modals/` and `components/modalsTemplate/`; do not remove them while imported.
- **Routing/API**: `src/routes/Router.tsx` lazily loads all six routes. Keep `/discount` singular and `/discounts` as its API resource. Axios lives in `services/configs/axios.ts`; shared endpoints/errors live in `services/shared/`.
- **Feature conventions**: Pages coordinate data/dialogs; Lists configure MetronicTable columns/actions. API modules return typed data; slices own request state. Use `@/` for shared imports and relative imports within features. Preserve current fields, confirmation restrictions, and theme behavior.
- **Styles**: Palette values live in `src/styles/themes.css`, semantic light/dark tokens in `src/styles/tokens.css`, and shared component styles in `src/index.css`.

## Environment
- `.env` sets `VITE_API_URL=http://localhost:3000` (dev) — can switch to production URL
- No secrets in repo; `.env` is committed with safe defaults

## ESLint Rules
- React refresh exports warning allowed only for constant exports
- Strict TypeScript: no unused locals/parameters, no fallthrough cases
- Max warnings set to 0 — all warnings must be fixed

## Data Backend
- `json-server` serves `db.json` as mock REST API
- Docker Compose dev setup runs app + json-server together
- For local dev without Docker: json-server must run separately on port 3000
