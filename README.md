# ivantsov.tech

Alex Ivantsov's personal site at <https://ivantsov.tech>. The homepage
introduces Alex, links to three projects, and keeps the college fund and
family media library one tap away in the main navigation.

## Stack

Astro 5 builds five static HTML pages with Tailwind CSS 4. Instrument Sans
and JetBrains Mono ship locally from Fontsource. Astro processes the original
portrait and family photos at build time. The illustrations are inline SVG.
No remote font calls, canvas runtime or animation library are needed.

## Pages

| Route | Content |
| --- | --- |
| `/` | Illustrated introduction, featured projects, a client record example, family links and contact options |
| `/projects` | Open source and private builds. The homepage links to individual project IDs. |
| `/about` | Profile, work, skills, principles and a fictional eight-system example |
| `/sms-privacy` | Personal-assistant SMS privacy policy |
| `/sms-terms` | Personal-assistant SMS terms |

Page files live under `src/pages/`. Edit the project index and homepage
summaries together in `src/data/projects.ts`. A project with an `art` key
also appears on the homepage. Keep its ID stable so shared links work.
Leave client names, employer repositories and private endpoints out of
public project descriptions.

## Commands

Run from the repo root.

| Command | Action |
| --- | --- |
| `npm ci` | Install dependencies from the lockfile |
| `npm run dev` | Dev server on `localhost:4321` |
| `npx astro check` | Check component and TypeScript diagnostics |
| `npm run build` | Build the static site to `./dist/` |
| `npm run preview` | Serve the built `./dist/` locally |
| `npm run astro -- --help` | Astro CLI passthrough |

Run the checks on Node 22 to match CI. Keep the checker dependencies in
the lockfile. Astro cannot install them interactively in CI. The checker
and language server are pinned together because the 2.17.4 language server
failed to load its TSX converter with this project on Node 22 and 24.
When upgrading, confirm the command reports the number of files checked.

## Visual checks

1. Open the homepage at phone, tablet and desktop widths. Verify the name,
   actions and social icons remain legible and the cabin fits in frame.
2. Switch to daylight, navigate to a project and return. The theme should
   persist. Dark is the default for a first visit.
3. Pause and resume the landscape. With reduced motion enabled, verify that
   the scene is still and the pause button is absent.
4. Try the menu with a keyboard, including Escape. Follow Family and Get
   in touch, then check the project anchors and About skills disclosures.

## Deploy

Push to `main` and the site ships. `.github/workflows/deploy.yml` builds the
`Dockerfile` and pushes the image to GHCR as
`ghcr.io/exploitacious/ivantsov.tech`, tagged `latest` plus the commit SHA.
The Dockerfile is two stages: `node:lts` runs `npm run build`, then
`nginx:alpine` serves the resulting `dist/` with `nginx.conf`. Pulling and
running the new image happens outside this repo.

Commits that only touch `**.md` are skipped by the deploy workflow
(`paths-ignore`), so documentation edits do not rebuild the image.

Two supporting workflows: `ci.yml` (astro check plus a build smoke test on
every PR and push to `main`) and `ghcr-cleanup.yml` (manual dispatch, keeps
the ten most recent tagged images).

## Brand

The IVA mark and the `IVANTSOV · TECH` lockup are specified in the
`Exploitacious/design-system` project, which is the source of truth for them.
It is a private repository, so no link is given here: a private-repo URL
404s for every public visitor of this site.

What that means in practice:

- `src/components/Brand.astro` is a hand port of the design system's
  `components/layout/Brand.jsx`. Change the mark or the wordmark there first,
  then port it here.
- `public/brand/` holds the distributable logo files (`logo.svg`,
  `logo-mono.svg`, `logo-tile.svg`, `logo-tile-cyan.svg`), and
  `public/favicon.svg` the favicon. They sit in `public/` rather than
  `src/assets/` because they are consumed as stable, unhashed URLs by avatars
  and link previews, not imported through the build pipeline. All five are
  byte-identical copies of the design system's `assets/`.
- Theme and type tokens live in `src/styles/global.css`. The header and footer
  keep a dark ground behind the brand in both themes.
- `src/components/AlpineScene.astro` draws the two palettes of the same
  mountain scene. `Landscape.astro` handles the crop, pause control and
  offscreen behavior. `ProjectArt.astro` draws the terminal, egg and servers.
  SVG IDs must be unique across the whole document, including the two
  copies of the IVA mark.
