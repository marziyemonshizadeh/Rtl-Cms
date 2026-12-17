
![GitHub commit activity (branch)](https://img.shields.io/github/commit-activity/y/marziyemonshizadeh/Rtl-Cms)
![GitHub language count](https://img.shields.io/github/languages/count/marziyemonshizadeh/Rtl-Cms)

# Rtl-Cms
This is a react js + typescript project bootstrapped with vite.
Please turn on your vpn first, then click on the link below
> Live demo [https://rtl-cms.vercel.app/](https://rtl-cms.vercel.app/)
## Technologies Used

![](https://img.shields.io/badge/html5-%23E34F26.svg?style=for-the-badge&logo=html5&logoColor=white)  ![](https://img.shields.io/badge/css3-%231572B6.svg?style=for-the-badge&logo=css3&logoColor=white)
![](https://shields.io/badge/TypeScript-3178C6?logo=TypeScript&logoColor=FFF&style=flat-square)
![](https://img.shields.io/badge/-ReactJs-61DAFB?logo=react&logoColor=white&style=for-the-badge)
![](https://img.shields.io/badge/tailwindcss-0F172A?&logo=tailwindcss)
![](https://img.shields.io/badge/React_Router-CA4245?style=for-the-badge&logo=react-router&logoColor=white)
![](https://img.shields.io/badge/redux-%23593d88.svg?style=for-the-badge&logo=redux&logoColor=white)
![](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)

## Local development

Install dependencies with `npm ci`. Start the mock API and frontend in separate
terminals:

```sh
npx --no-install json-server --watch db.json --port 3000
npm run dev
```

Set `VITE_API_URL=http://localhost:3000` in `.env` for local development. Run
`npm run lint`, then `npm run build` to verify changes. There is no test suite.

## Docker development

Start the frontend and mock API with:

```sh
npm run docker:dev
```

The frontend is available at http://localhost:5173 and the API at http://localhost:3000.
Docker installs dependencies from `package-lock.json` using `npm ci`. The startup
command renews the anonymous `/app/node_modules` volume so dependencies from an
older container cannot hide packages installed in the rebuilt image. This fixes
errors such as `Cannot find module 'tailwindcss-animate'` after adding dependencies.

While `npm run docker:dev` is running, open another terminal in the project folder
and run these checks in order:

```sh
npm run docker:lint
npm run docker:build
```

Both commands run inside the running `app` container. `docker:build` typechecks
and builds the frontend into `dist`; it does not rebuild the Docker image.

Stop the services with `npm run docker:dev:down`.

## CI/CD

GitHub Actions checks pull requests targeting `main` and pushes to `main`.
The **CI** workflow uses Node.js 24, caches npm downloads, and runs `npm ci`,
`npm run lint`, then `npm run build`. A failed step stops the job. New runs
cancel older runs for the same pull request or branch. You can also run it
manually from the repository's **Actions → CI → Run workflow** page once the
workflow is on the default branch. No automated test suite is configured.

Vercel deploys the frontend using the existing GitHub connection: branch pushes
produce previews, and pushes or merges to `main` deploy to production.
`vercel.json` configures installation, linting, building, the `dist` output,
and the fallback that lets React Router pages such as `/products` load when
opened directly or refreshed. Vercel runs lint and build independently of
GitHub Actions; either failure prevents that Vercel deployment from publishing.
This setup needs no Vercel token in GitHub secrets.

### One-time Vercel setup

Before pushing the configuration, open the existing **rtl-cms** project in
the [Vercel dashboard](https://vercel.com/dashboard):

1. Check that its Git connection points to
   `marziyemonshizadeh/Rtl-Cms` and its Production environment tracks `main`.
   Keep automatic Git deployments enabled for production and preview branches.
2. In **Settings → Build and Deployment**, use the repository root as the Root
   Directory and select **Node.js 24.x**. The framework, install command, build
   command, and output directory are defined in `vercel.json`.
3. In **Settings → Environment Variables**, set
   `VITE_API_URL=https://deploy-cms-json-server.vercel.app` for both **Preview**
   and **Production**. Remove any branch-specific override that still points
   to localhost. Vite embeds this public URL at build time, so changing it
   requires a new deployment. Keep the local `.env` pointed at
   `http://localhost:3000` for development.
4. Verify that the hosted API's `/products` endpoint returns JSON and that
   requests from the preview and production site are allowed by its CORS
   settings. Hosting the API is separate from this frontend pipeline.

Preview and production use the same API, so edits made in a preview affect the
same data as the live site. The CI build sets the same public API URL but does
not contact the API or require it to be running.

### First deployment and everyday use

1. Push the configuration on a branch and open a pull request into `main`.
2. Open the pull request's **Checks** tab and confirm **Lint and build** passes.
   Open the Vercel preview link, check that data loads, and refresh `/products`
   to verify routing. Confirm that JavaScript and CSS assets load successfully.
3. To verify the failure gate, temporarily introduce an unused variable on a
   disposable branch and confirm both GitHub CI and Vercel's lint step fail.
   Remove the variable and confirm both checks recover before merging.
4. Merge the passing pull request. Check Vercel's production deployment is
   ready, then verify the live site loads data and supports route refreshes.

For future changes, repeat the pull request, preview, and merge steps.
To require a passing CI check before merging, configure a GitHub branch rule
for `main` requiring **Lint and build** after its first run. The workflow alone
does not block merges.

### Failed runs and rollback

- For a CI failure, open **GitHub → Actions → CI**, select the failed run and
  step, then fix the error. Reproduce it locally with Node.js 24 by running
  `npm ci`, `npm run lint`, and `npm run build` in that order. If `npm ci`
  reports a lockfile mismatch after dependency changes, update and commit
  `package-lock.json` with `package.json`. Push the fix to rerun the checks.
- For a Vercel build failure, open the failed deployment's build logs. If the
  page builds but data does not load, check `VITE_API_URL` for that deployment
  environment and the browser's Network tab for API or CORS failures. Redeploy
  after changing environment variables.
- To restore a previous production version, use **Instant Rollback** on the
  Vercel project's production deployment and select an eligible working
  deployment. This restores the frontend; it does not revert API data. After
  fixing the code, use **Undo Rollback** to promote a working deployment and
  re-enable automatic assignment of production domains.

References: [GitHub Actions for Node.js](https://docs.github.com/en/actions/tutorials/build-and-test-code/nodejs),
[Vite on Vercel](https://vercel.com/docs/frameworks/frontend/vite),
and [Vercel rollback](https://vercel.com/docs/instant-rollback).

## Theme customization

Edit `src/styles/themes.css` for palette colors and `src/styles/tokens.css` for
shared light/dark surfaces, font, and radius. `src/index.css` imports these files
and defines shared component styles. Color variables accept complete CSS
colors: names such as `red`, hex values such as `#ef4444`, and functions such as
`rgb(239 68 68)` or `hsl(0 84% 60%)`. Bare HSL channels such as `0 84% 60%`
must be wrapped in `hsl(...)`.

- Change `--primary-light` and `--primary-dark` in the selected palette to recolor
  buttons, links, focus rings, primary charts, and sidebar accents. Adjust
  `--primary-foreground-light` and `--primary-foreground-dark` for text contrast.
- Change page, card, text, border, and status colors in `:root` for light mode
  and `:root.dark` for dark mode in `tokens.css`. The theme switch selects the mode.
- The sidebar starts with its own dark palette. Its `--sidebar-*` variables
  control both desktop and mobile menus, including hover states and borders.
  Sidebar accents use the palette's `--primary-dark` unless you override `--sidebar-primary`.
- `--chart-1` through `--chart-4` control the radial chart series;
  `--chart-label` controls its labels. `--success`, `--warning`, `--info`, and
  `--destructive` control status colors independently of branding.
- `--font-sans` sets the font stack. `--radius` controls components using
  Tailwind's `rounded-lg`, `rounded-md`, and `rounded-sm`; other radius classes
  keep their own sizes.

To make the sidebar follow the application's light/dark mode, replace its five
palette declarations inside `:root` with:

```css
--sidebar-background: var(--card);
--sidebar-foreground: var(--foreground);
--sidebar-muted-foreground: var(--muted-foreground);
--sidebar-accent: var(--muted);
--sidebar-border: var(--border);
```

For an always-light sidebar, use `white`, `hsl(240 6% 12%)`,
`hsl(240 4% 44%)`, `hsl(240 5% 94%)`, and `hsl(240 6% 90%)`, respectively.
For a different sidebar palette only in dark mode, add overrides for these
variables inside `.dark`.

Vite applies saved CSS changes during development. Restart the dev server after
changing Tailwind configuration. For a deployed site, rebuild and redeploy to
apply changes.

## Features

- Dashboard with monthly sales, annual sales, and per-product charts using local datasets.
- Products: create, edit, view details, and delete.
- Users: edit, view details, and delete existing users.
- Comments: read, confirm/cancel, and delete. Confirmed comments cannot be viewed or deleted.
- Orders: view details, confirm/cancel, and delete unconfirmed orders.
- Discounts: confirm/cancel and delete unconfirmed codes at `/discount`.
- Shared tables with search, sorting, URL pagination, mobile cards, and request states.
- Persian RTL layout, responsive navigation, saved dark mode, and palette selection.

## Code organization

`src/routes/Router.tsx` lazily loads all six pages. Feature pages stay under
`src/pages/Products`, `Users`, `Comments`, `Orders`, and `Discounts`; the dashboard
remains at `src/pages/home/home.tsx` with datasets in `src/datas.ts`.

Each feature keeps its Page/List, API module, Redux slice, and model together.
Products and Users keep form models and validation inside their existing
`AddProduct`/`AddUser` folders. Pages coordinate data and dialogs; Lists configure
the shared MetronicTable and row actions. Only Products exposes a creation action.

Shared forms and tables live in `src/components/@base/`, dialog primitives in
`src/components/ui/`, and active modal wrappers in `src/components/Modals/` and
`src/components/modalsTemplate/`. Keep these wrappers while pages use them.
`src/services/configs/axios.ts` owns the HTTP client; resource endpoints and error
normalization live in `src/services/shared/`.

`src/redux/store.ts` assembles feature reducers and both existing theme reducers.
Typed hooks live in `src/redux/hooks.ts`; mutation notifications share one listener
and one application ToastContainer. Dark mode uses the `IsDarkMood` storage key;
palette selection uses `theme`.

For feature changes, follow the existing Page/List/API/store/form ownership, use
`@/` for shared imports, and keep feature-local imports relative. Keep routes,
API fields, Persian labels, and confirmation restrictions intact.

## Screenshots
<!-- ![](./src/assets/1.png) -->
<!-- ![](./src/assets/2.png) -->
<!-- ![](./src/assets/3.png) -->
<!-- ![](./src/assets/4.png) -->
<!-- ![](./src/assets/5.png) -->
<!-- ![](./src/assets/6.png) -->
<!-- ![](./src/assets/7.png) -->
<!-- ![](./src/assets/8.png) -->
## Project Status

The CMS is implemented. `REFACTOR_PLAN.md` records the code audit, completed
cleanup, deferred folder moves, and outstanding browser acceptance checks.

## Contact

Created by Marzieh Monshizadeh :)

