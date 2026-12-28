# Portfolio

My personal portfolio, presenting my experience, projects and education as a
quest log.

**[Visit the portfolio](https://alurei97.github.io/portfolio/)**

## Features

- Interactive timeline and chronological list of entries
- Responsive layout with desktop details and a mobile detail sheet
- Shareable entry links using URL hashes
- Entry details with highlights, technologies, screenshots and project links
- English and Spanish, with light and dark themes
- Contact links and downloadable CVs

## Stack

- **UI:** React and TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS, CSS variables and self-hosted fonts
- **State and localization:** React hooks and context, with typed EN/ES strings
- **Testing:** Vitest
- **Code quality:** ESLint, TypeScript and Prettier
- **Hosting:** GitHub Pages and GitHub Actions

## Project structure

```text
src/
  assets/          Imported assets, including the avatar
  components/      UI components, component hooks and colocated tests
  context/         Language context and provider
  data/            Portfolio content and shared data types
  hooks/           Shared React hooks
  i18n/            English and Spanish interface strings
  lib/             Timeline layout, ordering and other utilities with tests
  App.tsx          Application shell
  index.css        Tailwind theme and global styles
  main.tsx         Application entry point
public/            CVs, screenshots, favicon, sitemap and social preview
docs/              Project requirements and design references
.github/workflows/ GitHub Pages deployment workflow
```

The timeline's date scaling, layout and ordering logic lives in `src/lib/`,
separate from the React components. Tests are colocated with the modules and
components they cover.

## Run locally

The deployment workflow uses Node.js 24.

```bash
npm ci
npm run dev
```

Open the address printed by Vite, including the `/portfolio/` path. The default
development URL is `http://localhost:4173/portfolio/`.

## Checks and build

```bash
npm run check
```

This runs linting, typechecking, tests and a production build. To build or
preview separately:

```bash
npm run lint
npm run typecheck
npm test -- --run
npm run build
npm run preview
```

## Updating content

- Edit portfolio entries and About content in
  [`src/data/entries.ts`](src/data/entries.ts). Entry fields are defined in
  [`src/data/types.ts`](src/data/types.ts); provide English and Spanish text
  for localized fields.
- Edit interface translations in [`src/i18n/strings.ts`](src/i18n/strings.ts).
- Store screenshots and CVs in [`public/`](public/). Existing screenshot paths
  use Vite's `BASE_URL` so they work under the `/portfolio/` deployment path.
- Theme colors are defined in [`src/index.css`](src/index.css).

## Deployment

The site is hosted on GitHub Pages at `/portfolio/`. The
[`Deploy`](.github/workflows/deploy.yml) workflow runs manually through
GitHub Actions, checks the project and publishes the `dist/` build. Its push
trigger is currently disabled; select **Actions → Deploy → Run workflow** to
publish. The base path is configured in [`vite.config.ts`](vite.config.ts).

## License

[MIT](LICENSE)
