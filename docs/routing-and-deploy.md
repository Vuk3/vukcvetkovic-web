# Routing and deploy

Sixty-eight prerendered pages, four locales, six projects, seven games, on Cloudflare.
Every route exists twice - once unprefixed for English and once under `[lang]` for the other three - and
the whole build is static: `dist/server` comes out **empty** and nothing runs at request
time.

> [docs/README.md](./README.md) is the map, but **you should not need it to work on
> routing** - everything below is self-contained. The rules that apply while editing a
> page are in [src/CLAUDE.md](../src/CLAUDE.md).

---

## 0. Working on routing

| I need to change… | Touch |
|---|---|
| a page's `<head>`, canonical, hreflang, OG tags | [src/layouts/Base.astro](../src/layouts/Base.astro) - the only layout |
| the homepage's sections or their order | [Home.astro](../src/components/Home.astro), not the two routes that render it |
| **add a route** | two files: the unprefixed one and its `[lang]` twin, plus a shared body component - §1 |
| how a locale prefix is put onto a path | `localizePath` in [src/i18n/utils.ts](../src/i18n/utils.ts) - read §3, it is coupled to `build.format` |
| the emitted filenames (`.html` vs `index.html`) | `build.format` in [astro.config.ts](../astro.config.ts) - **read §3 first**, three things depend on it |
| how an unmatched URL is answered | `not_found_handling` in [wrangler.jsonc](../wrangler.jsonc) + the two 404 routes - §4 |
| image optimization | `adapter: cloudflare({ imageService })` in [astro.config.ts](../astro.config.ts) - §5 |
| a response header (HSTS, the CSP, framing) | [public/_headers](../public/_headers) - §5, the adapter adds the caching rule |
| how `http://` or `www.` is redirected | the Cloudflare dashboard, not the repo - §5 |
| `robots.txt` | [src/pages/robots.txt.ts](../src/pages/robots.txt.ts) - generated, not a static file |
| **a page's share card** (`og:image`) | [src/og/](../src/og/) - drawn at the end of the build, not a route - §5 |
| the sitemap | the `sitemap()` integration in [astro.config.ts](../astro.config.ts) - **read §6**, the trailing slash is added by hand |

**Read §3 before changing `build.format`.** Three separate things depend on `'preserve'`,
and only one of them is obvious.

---

## 1. Every route exists twice

`prefixDefaultLocale: false`, so English is unprefixed and the other three locales are
generated from a `[lang]` route. That gives twenty-four route files for twelve logical pages:

| Page | English | Prefixed | Body |
|---|---|---|---|
| home | [index.astro](../src/pages/index.astro) | [\[lang\]/index.astro](<../src/pages/[lang]/index.astro>) | [Home.astro](../src/components/Home.astro) |
| project index | [projects/index.astro](../src/pages/projects/index.astro) | [\[lang\]/projects/index.astro](<../src/pages/[lang]/projects/index.astro>) | [ProjectIndex.astro](../src/components/ProjectIndex.astro) |
| project page | [projects/\[slug\]/index.astro](<../src/pages/projects/[slug]/index.astro>) | [\[lang\]/projects/\[slug\]/index.astro](<../src/pages/[lang]/projects/[slug]/index.astro>) | [ProjectDetail.astro](../src/components/ProjectDetail.astro) |
| 404 | [404.astro](../src/pages/404.astro) | [\[lang\]/404.astro](<../src/pages/[lang]/404.astro>) | [NotFound.astro](../src/components/NotFound.astro) |
| game index | [games/index.astro](../src/pages/games/index.astro) | [\[lang\]/games/index.astro](<../src/pages/[lang]/games/index.astro>) | [GameIndex.astro](../src/components/GameIndex.astro) |
| 2048 | [games/2048/index.astro](../src/pages/games/2048/index.astro) | [\[lang\]/games/2048/index.astro](<../src/pages/[lang]/games/2048/index.astro>) | [Game2048.astro](../src/components/Game2048.astro) |
| Minesweeper | [games/minesweeper/index.astro](../src/pages/games/minesweeper/index.astro) | [\[lang\]/games/minesweeper/index.astro](<../src/pages/[lang]/games/minesweeper/index.astro>) | [Minesweeper.astro](../src/components/Minesweeper.astro) |
| Memory | [games/memory/index.astro](../src/pages/games/memory/index.astro) | [\[lang\]/games/memory/index.astro](<../src/pages/[lang]/games/memory/index.astro>) | [Memory.astro](../src/components/Memory.astro) |
| Accretion | [games/accretion/index.astro](../src/pages/games/accretion/index.astro) | [\[lang\]/games/accretion/index.astro](<../src/pages/[lang]/games/accretion/index.astro>) | [Accretion.astro](../src/components/Accretion.astro) |
| Battleship | [games/battleship/index.astro](../src/pages/games/battleship/index.astro) | [\[lang\]/games/battleship/index.astro](<../src/pages/[lang]/games/battleship/index.astro>) | [Battleship.astro](../src/components/Battleship.astro) |
| Cube | [games/cube/index.astro](../src/pages/games/cube/index.astro) | [\[lang\]/games/cube/index.astro](<../src/pages/[lang]/games/cube/index.astro>) | [Cube.astro](../src/components/Cube.astro) |
| Four in a Row | [games/four-in-a-row/index.astro](../src/pages/games/four-in-a-row/index.astro) | [\[lang\]/games/four-in-a-row/index.astro](<../src/pages/[lang]/games/four-in-a-row/index.astro>) | [FourInARow.astro](../src/components/FourInARow.astro) |

⚠️ **A game gets a route pair of its own, and that is the one place this table breaks its
own pattern.** It is about the *files*, not the URLs - `/projects/encryptix/` and
`/games/2048/` look identical from outside, and both have a slug in them. What differs is
where that slug comes from:

| | On disk | Pages built |
|---|---|---|
| projects | one file, `projects/[slug]/index.astro` | four, from `getStaticPaths` |
| games | one directory per game, `games/2048/`, `games/minesweeper/`, `games/memory/`, `games/accretion/`, `games/battleship/`, `games/cube/`, `games/four-in-a-row/` | one each, no parameter |

Every project page is the same page with different data, so one parameterised file covers
all four and always will. A game is its own program - its own markup, its own script, its
own bundle - and there is no "the game component" for a `[slug]` route to render. It would
have to import all of them and pick one by slug, and because Vite resolves imports
statically, **that single import list would pull every game's code into every game's
page**. Two files per game is what keeps a game paying only for itself.

Adding one is five steps and the recipe is in
[content-and-i18n.md §Adding a game](./content-and-i18n.md#7-adding-a-game).

**The rule that keeps this from being duplication: a route file holds no markup.** It
resolves `lang`, calls `getDict` for the meta strings, and renders `Base` around one shared
body component. That is why the pairs cannot drift - there is nothing in them to drift.

The English half hardcodes `lang = defaultLocale`. The prefixed half maps
`getStaticPaths` over `prefixedLocales` (which is `locales` minus `en`) and narrows the
param with `resolveLang`. **`Astro.currentLocale` is used nowhere** - locale always comes
from the param or the constant.

Project routes take the project itself through `props` rather than looking it up again from
the slug, so the route and the component cannot disagree about which entry they are
rendering. The prefixed one `flatMap`s three locales over the project list.

`/en/` deliberately does not exist. Nothing generates it, so it lands on the root 404.

⚠️ **Anything in `src/pages/` is a route, including a `.md` file.** Astro treats markdown
there as a page, so a note left in that directory builds as a public HTML page and
`@astrojs/sitemap` submits it to crawlers. This is why the routing rules live in
[src/CLAUDE.md](../src/CLAUDE.md) rather than in `src/pages/`. Prefix anything else with `_`
to keep it out of the route table, and **check the page count**: the build prints it, and it
should be four locales times four fixed shapes, plus a 404, one detail page per project per
locale, and one page per game per locale - 68 with six projects and seven games today.

---

## 2. `Base.astro` is the only layout

Everything in `<head>` is built there, and three of its behaviours are worth knowing:

- **`noindex` drops the canonical and the whole hreflang set with it**, not just the robots
  meta. Those tags describe a page worth indexing in four languages, which a 404 is not.
  The value is `noindex, follow` - the page is not worth indexing but the link out of it is
  worth crawling. Both 404 routes pass `noindex`.
- **The theme script is `is:inline` and must stay that way.** It runs before first paint to
  put `.dark` on `<html>`, and a bundled version would flash. It reads `localStorage`, falls
  back to `prefers-color-scheme`, and swallows a storage exception (private mode) into
  light. When a theme is stored it also points the `theme-color` tags at it, which is why
  those two tags come before the script in `<head>`: it can only find what is already
  parsed. See [design-system.md §Theming](./design-system.md#8-theming-is-class-based-except-for-two-tags).
- **The `Person` and `WebSite` JSON-LD is emitted on the four home pages only**, gated on
  `isHome`, which compares `canonical.pathname` against `localizePath('/', lang)` rather
  than taking a prop - so the English route and its `[lang]` twin cannot disagree about
  which of them is a home page. Every value is read from [site.ts](../src/site.ts) or the
  dictionary, including `jobTitle`, which comes from the role marked `current`. The two
  `@id`s are absolute and identical across the four, so they describe one entity rather
  than four, and `inLanguage` lists every locale for the same reason. ⚠️ **A wrong
  `sameAs` URL does not merely fail to help, it hands the entity to somebody else's
  account**, which is why the links are never written down here by hand.
- **The disclosure dismissal script lives here, not in the components.** One listener
  covers every `details[data-menu]` on the page - both the mobile section menu and the
  language switcher. It handles Escape, pointer-down outside, and clicking a link inside,
  because a native `<details>` has no light dismiss and the section links are same-page
  anchors that would leave the panel sitting over the section it just jumped to.

- **The share card is chosen by the path.** `ogImageFor` ([src/og/paths.ts](../src/og/paths.ts))
  answers `/og/<lang>/<section>/<slug>.png` for a project or a game and
  `/og/<lang>/<section>.png` for their indexes, and `undefined` everywhere else, where
  `site.ogImage` (the portrait) stands. With a card of its own a page's image alt is its
  title. The files themselves are drawn after the build (§5).

Canonical, hreflang and OG URLs are all built by running `Astro.url.pathname` back through
`localizePath`, which is what §3 is about.

---

## 3. `build.format: 'preserve'` and the three things coupled to it

`'preserve'` rather than the default `'directory'`. It exists **for the 404 pages** and it
touches two other things.

**Why.** `not_found_handling: "404-page"` serves the nearest file literally named
`404.html`, walking up from the requested path. Under `'directory'`,
[\[lang\]/404.astro](<../src/pages/[lang]/404.astro>) is written out as
`/sr/404/index.html`, which that walk never finds, so `/sr/nonsense` fell back to the
English page. `'preserve'` writes `/sr/404.html` instead.

**What it does not change.** Index routes still emit `index.html`, so the four real page
shapes keep their extensionless URLs: `/`, `/sr/`, `/projects/`, `/sr/projects/`. Verified
in `dist/`:

```
dist/client/404.html                              dist/client/de/404.html
dist/client/index.html                            dist/client/de/index.html
dist/client/projects/index.html                   dist/client/de/projects/index.html
dist/client/projects/object-detection/index.html  …
```

⚠️ **This is why the project pages are `[slug]/index.astro` and not `[slug].astro`.** Under
`'preserve'`, a `[slug].astro` would emit `projects/object-detection.html` and the URL would
grow an extension. The extra directory level is load-bearing, not an accident.

⚠️ **It is also why `localizePath` tests for a file extension.** On a 404 page
`Astro.url.pathname` is `/404.html`, and the language switcher used to emit
`/de/404.html/` - a path that exists nowhere. The trailing slash is now added only when the
path does not end in an extension:

```ts
const isFile = /\.[a-z0-9]+$/i.test(rest);
return `${prefix}/${rest}${isFile ? '' : '/'}`;
```

Verified in the built output: the switcher on `/de/404.html` links to `/404.html`,
`/sr/404.html`, `/fr/404.html`, and on `/de/projects/object-detection/` it links to
`/projects/object-detection/`. Both correct, by two different branches of the same
function.

---

## 4. How a 404 is answered

Two mechanisms have to agree.

`assets.not_found_handling: "404-page"` in [wrangler.jsonc](../wrangler.jsonc) serves the
**nearest** `404.html` walking up from the requested path. So:

| Request | Served |
|---|---|
| `/de/typo` | `/de/404.html` - German |
| `/de/projects/typo` | `/de/404.html` - walks up |
| `/typo` | `/404.html` - English |
| `/en/anything` | `/404.html` - `/en/` is not a generated prefix |

⚠️ **Without `not_found_handling` the build is pure static assets with no Worker behind
them**, an unmatched path returns a bodiless 404, and
[src/pages/404.astro](../src/pages/404.astro) would never be reached at all. The setting is
what makes the per-locale pages worth having.

Both 404 routes pass `noindex` to `Base`, so neither carries a canonical or hreflang tags,
and `@astrojs/sitemap` keeps them out of the sitemap - **as long as the locale is registered
in [astro.config.ts](../astro.config.ts)**. See
[content-and-i18n.md §6](./content-and-i18n.md#6-adding-a-locale): a locale missing from that
list gets its 404 indexed.

---

## 5. Cloudflare and what actually ships

The adapter is present for one reason, stated in the config: **`imageService: 'compile'`**.

Left to itself the Cloudflare build resolved images through a runtime `/_image` endpoint and
then deployed static assets with nothing behind that route, so every variant 404ed in
production while a local build was fine. `'compile'` puts `sharp` back into the build, so
variants are written into `/_astro` with content hashes and no image touches the runtime.
That is also why `sharp` is an explicit devDependency rather than being left to hoisting.

`output: 'static'`, so the adapter shapes the output and turns no route on-demand.
**`dist/server` builds empty.**

[wrangler.jsonc](../wrangler.jsonc) is the *input*, not what ships. At build time the
adapter writes `dist/client/wrangler.json` with the directory relative to itself and points
wrangler at that, so the `assets.directory` path in the checked-in file only matters if
wrangler is invoked directly. The adapter also writes `.assetsignore` next to the output,
and puts its own rule, immutable `Cache-Control` for `/_astro/*`, at the top of `_headers`.

### Every response carries the security headers

[public/_headers](../public/_headers) sets them on `/*`, and the build copies it to
`dist/client/`, where the adapter's caching rule lands above it. The adapter skips that rule
if a rule in the file already sets `Cache-Control` on `/_astro/`, so the file sets none.

- **HSTS** for a year, with `includeSubDomains`: www and media are both served over HTTPS.
- **`X-Content-Type-Options`, `Referrer-Policy` and `X-Frame-Options`**, plus `frame-ancestors`
  in the CSP, so no other site can frame a page.
- **The CSP holds only directives that need no hashes**: `frame-ancestors`, `base-uri`,
  `form-action`, `object-src` and `upgrade-insecure-requests`. A `script-src` or `style-src`
  would have to hash the five inline scripts and the inlined stylesheets, which change with
  every edit to them, and allow the `style` attributes that carry the tile spans.
- ⚠️ **`Permissions-Policy` names only features Chrome recognises.** An unknown one, such as
  the retired `interest-cohort`, is logged as a console error on every page. `fullscreen`
  stays out of the list because the demo video's fullscreen button uses it.

Cloudflare's parser skips the `#` comment lines, so the reasoning lives in the file itself.

### http and www are redirected in the Cloudflare dashboard

**Nothing in the repository redirects.** Both redirects are set on the zone
**vukcvetkovic.com** in the Cloudflare dashboard, and both run before the Worker, so a
redirected request never reaches it.

| From | To | Where in the dashboard |
|---|---|---|
| `http://` on any host in the zone (the site, www, media) | the same URL on `https://`, 301 | SSL/TLS → Edge Certificates → **Always Use HTTPS** |
| `https://www.vukcvetkovic.com/*` | `https://vukcvetkovic.com/${1}`, 301, query string kept | Rules → **Redirect Rules**: a Single Redirect, wildcard pattern, Preserve query string on |

`http://www.vukcvetkovic.com/sr/` takes both, in two hops: to `https://www.…` first, then
to the apex.

- ⚠️ **One Worker, `vukcvetkovic-web`, is the whole site.** Workers & Pages →
  vukcvetkovic-web → Settings → Domains & Routes lists both `vukcvetkovic.com` and
  `www.vukcvetkovic.com` as custom domains. Deleting the Worker takes the site down, not
  only www.
- ⚠️ **www stays a custom domain on the Worker.** The Worker no longer answers it, but a
  custom domain owns the DNS record it was created with. Removing www there removes the
  record, and with no record the request never reaches Cloudflare for the rule to catch:
  every old www link would fail instead of redirecting.
- **HSTS is not switched on in the dashboard.** [public/_headers](../public/_headers) sends
  it, and enabling it under Edge Certificates as well would send the header twice.

### What lands in `dist/client/_astro/`

Three woff2 faces, 61 webp variants and **nine JavaScript files**, which are the games.
The webp files are the portrait at 360, 600 and 730 wide (the browser picks by `sizes`), the
school's crest and the two companies' logos on the Experience rail at 1x, 2x and 3x, the three
demos' posters at 2400, BounceReel's and Gym's three video posters each at 480 for the card and
540 for the page and their four screenshots each at 480, 800, 1200 and 1600, and the header's V mark at 36px and 72px - generated by
`astro:assets` from `public/apple-touch-icon.png`, which stays the touch icon untouched, so a
page no longer downloads a 7.6 KB PNG for a 36px mark.

The Latin face (`archivo-latin-wdth-normal`) is also **preloaded** from
[Base.astro](../src/layouts/Base.astro), imported with `?url` so it resolves to the same
hashed file as the `@font-face`. A mobile Lighthouse run on the build, served compressed,
took first paint from 1.8s to 1.2s with it and the project pages' layout shift from 0.025 to
0: mobile 99 and desktop 100 on every category.

`build.inlineStylesheets: 'always'` puts the whole stylesheet inside every document, so
nothing render-blocking stands between the first response and the first paint, and the
`@font-face` rules are known as soon as the head is parsed rather than one fetch later. It
costs 9 to 14 KB gz a page and the CSS is no longer cached across pages. The full reasoning
is on the option in [astro.config.ts](../astro.config.ts).

⚠️ **A page area's CSS is inlined only into the pages that show it.** global.css is on
every page, and each area has its own file under [src/styles/](../src/styles/) imported by
its component: `home.css`, `project.css`, `flow.css` (the request diagram), `notfound.css`,
and one file per game under `games/` with `shared.css` for their common chrome. Measured on
the build: the 404 carries 9.9 KB gz of CSS, the project index 14.0 KB, a project page 14.5
KB, a game's page 12.6 to 16.7 KB, the home page 18.8 KB, and the games index 32.8 KB, since
it shows all seven thumbnails, whose markup and CSS are the games' own. That is why the
homepage draws the games small ([GameMinis.astro](../src/components/GameMinis.astro), under
3 KB gz) rather than showing the thumbnails: they cost it 25 KB gz of CSS and 0.2s of first
paint on a throttled phone. Everything in one file would put the games index's weight on
every page.

The five `<script>` blocks - the pre-paint theme script, the theme toggle, the disclosure
dismissal, the active-section indicator and the command menu - are all small enough that
Astro inlines them into each page rather than emitting a bundle. About 4.8 KB of JS per page
(1.9 KB gz), in a 58 KB gz home page, with no extra request. Keep it that way: see [src/components/CLAUDE.md](../src/components/CLAUDE.md).

Eight of the files in `_astro` are the seven game engines and the piece they share. 2048 is
2.9 KB gz, Minesweeper 3.6 KB, Memory 4.4 KB, Accretion 5.3 KB, Battleship 6.0 KB, Cube
11.1 KB, Four in a Row 6.1 KB, and the shared chunk 1.6 KB: [games/record.ts](../src/games/record.ts),
[games/sound.ts](../src/games/sound.ts) and [games/burst.ts](../src/games/burst.ts) in one
file, because all seven games import all three and Rollup puts modules with the same
importers into the same chunk. Each engine is requested by its own route
and that route's three locale twins, and by nothing else, which is the point: a game pays
for itself and the rest of the site is unchanged.

The ninth is the cube's hint planner, 4.4 KB gz, and it is a dynamic `import()` rather
than part of the engine: the page does not name it and nothing preloads it, so it is
fetched the first time a reader asks for a hint and never otherwise.

⚠️ **Accretion is the only page on the site that runs on every frame**, because it is a
physics simulation rather than a board that changes when pressed. A well of 46 bodies
costs 0.11ms of solver a step against a 16.7ms budget, measured, so the cost is the
transform writes rather than the mathematics. Its sky is markup drawn at build time, 3.4 KB
gz on this page and nothing on any other.

⚠️ **The record is a third file rather than a copy inside each game**, because two entry
points import it and Rollup splits what they share. That is one extra request on a game
page and none anywhere else, and a reader who plays both games fetches it once. Do not
try to inline it back - the alternative is the same bytes twice.

**`PUBLIC_GAME_SIGN_KEY` is the only environment variable the site reads**, and it is
optional: it signs the stored best score of every game, and
[games/record.ts](../src/games/record.ts) falls back to a literal so a build without it
works. Set it in the Cloudflare build environment to keep the key out of the
repository, and understand what that is worth - the `PUBLIC_` prefix is required for client
code, which means Vite substitutes the value into the shipped bundle either way. Changing it
invalidates every record signed with the old key and they restart at zero. The reasoning is
in [design-system.md §9](./design-system.md#9-the-game-boards-and-the-one-place-the-palette-opens-up).

`archivo` is imported as the `wdth` build, which costs 90 KB latin against 35 KB for weight
alone. That is deliberate - width *is* the display/text contrast on this site, so it is the
whole type system rather than an extra axis.

⚠️ **Two of the three faces load on every page, not one.** `latin` is 90 KB and `latin-ext`
is 86 KB, so the real type cost is 176 KB. `Cvetković` puts `ć` (U+0107) inside the
`latin-ext` unicode-range, and the name is in the `<h1>` of every page in all four locales,
so no page escapes the second subset. `vietnamese` never loads. None of this is on the
critical path: `font-display: swap` paints the fallback immediately and measured CLS is 0.

### The share cards are drawn after the pages

Every project, every game and the two indexes share a card of their own, in each of the
four languages: 60 PNGs at 1200x630 under `dist/client/og/`, about 54 KB each and 3.2 MB
together, drawn in about 10 seconds at the end of `pnpm build`. How they look is
[design-system.md §10](./design-system.md#the-share-cards).

- **An integration, not an endpoint.** `shareCards()` ([src/og/integration.ts](../src/og/integration.ts))
  runs on `astro:build:done`, in Node. ⚠️ The Cloudflare adapter prerenders pages in
  workerd (`prerenderEnvironment` defaults to `'workerd'`), where resvg's native renderer
  and the file system are not available, so a `.png.ts` route would fail there. The hook
  writes into `config.build.client`, beside the pages.
- **The pipeline is satori, resvg and sharp**, all build-only: satori lays out a tree of
  flexbox boxes and writes SVG with every glyph as a path, resvg rasterises it, and sharp
  (already a dependency for the image service) packs it into a dithered palette PNG, about
  a quarter of resvg's size. `satori` and `@resvg/resvg-js` are devDependencies and nothing of
  them reaches a browser.
- ⚠️ **The type is four static TrueType cuts of Archivo in [src/og/fonts](../src/og/fonts/)**,
  because satori reads neither woff2 nor variable axes. They were cut from the fontsource
  variable woff2, latin and latin-ext merged, with fontTools' instancer (display 720/125,
  tile 680/112, label 600/108, text 440/100, as `wght`/`wdth`). A character not in them
  fails the build naming the text, rather than drawing nothing - so a new language or a
  symbol in a title shows up here first.
- **The data comes in through static imports**, the dictionaries, site.ts and each game's
  stylesheet: astro.config.ts is loaded through Vite, so TypeScript and site.ts's image
  import resolve in it, which a dynamic import from inside the hook would not.
- ⚠️ **The build checks its own output**: every page's `og:image` under `/og/` must be a
  file that was drawn, or the build fails listing the pages. A new game with no board in
  [src/og/boards.ts](../src/og/boards.ts) fails there, and so does a type error in the
  generator, since `astro check` covers it.
- **The dev server draws nothing.** A page's card address 404s under `astro dev`; build and
  serve `dist/client` to see one, or open the PNG under `dist/client/og/`.
- ⚠️ **`@resvg/resvg-js` is in `vite.optimizeDeps.exclude`** in
  [astro.config.ts](../astro.config.ts), or `astro dev` dies before serving a page with
  `UNLOADABLE_DEPENDENCY ... stream did not contain valid UTF-8`. In dev, Astro pre-bundles
  every package any file under `src/` imports, for workerd, and src/og is under `src/`:
  the bundler reaches resvg's `.node` binary and cannot read it. Nothing the dev server
  runs imports src/og, so leaving resvg out costs nothing. Taken out of the list, dev
  fails again, which is how it was checked.

### Video lives on R2, not in the repo

Every clip is in the R2 bucket `vukcvetkovic-media`, served on the custom domain
**media.vukcvetkovic.com**, and [src/site.ts](../src/site.ts) holds its full URL: `demo.src`,
and `loop` and `clip` on each of a project's `reels`. Only the posters, a frame of each clip,
are in the repo (src/assets), so the build sizes them like every other image.

⚠️ **Size is not the only reason, so a small clip goes there too.** A Worker's assets cap a
file at 25 MiB, and they also answer a `Range` request with a whole `200` instead of a
`206`. Safari asks for a range before it plays anything and refuses a server that ignores
it, so a clip in `public/` plays in Chrome and stays a still picture on an iPhone. R2
answers `206`.

⚠️ **Upload before anything asks for the address, a deploy included.** The Cache Rule below
keeps a `404` for a year just as it keeps a clip, so an address opened before its file is
there, or in the first seconds after the upload, goes on answering `404` with the file in the
bucket. On the site that is a poster that never plays, and nothing in the build says so. It
takes a purge of that URL, or another file name. To check a new clip without the risk, ask
with a query nobody has used, which is cached apart from the clip's own address, and look for
`206`:

```sh
curl -s -o /dev/null -w '%{http_code}\n' -r 0-1 "<url>?check=$(date +%s)"
```

| Clip | On R2 | Size |
|---|---|---|
| a card's loop, `loop` | `bouncereel-<slug>-card.mp4` | 360x640, 9 s, about 320 KB. Three play at once, so they are kept this small |
| a page's reel, `clip` | `bouncereel-<slug>-full.mp4` | 540x960, 30 s, 1.5 to 2.3 MB |
| BounceReel's demo | `bouncereel-studio.mp4` | 1720x994, 33 s, 3.7 MB |
| Gym's cards, `loop` | `gym-<slug>-card.mp4` | 360x640, 9 s, 200 to 370 KB: the first 9 s of the page's clip, so both open on the same poster |
| Gym's page, `clip` | `gym-<slug>-full.mp4` | 540x960, 22 to 29 s, 1.5 to 2.2 MB |
| Gym's demo | `gym-app.mp4` | 1720x992, 35 s, 4.5 MB |

The reels are flat colour on black, which takes a much higher `-crf` than a screen recording:
`-preset slower -tune animation -crf 29` for a page's reel, and `-crf 25` for the demo, with
everything else as below. The loops are BounceReel's own gallery clips, copied as they are.

Gym's are recorded from its production build in headless Chrome, with the made-up account its
own screenshots use (`scripts/example.ts` there), never a real one. `-preset slow`, `-crf 23`,
and 24 for the loops. ⚠️ Chrome's frames are JPEGs, whose colours are BT.601: they are converted
and tagged as BT.709 (`in_color_matrix=bt601:out_color_matrix=bt709`), or the app's red shifts
from its poster's when the clip starts.

- **Upload an H.264 MP4 with no sound and fast start**, the index at the front of the file
  (`moov` before `mdat`), so it plays while it is still arriving. Cloudflare caches `.mp4`
  at the edge and does not cache `.mov`: a `.mov` goes to R2 on every request.
- **Encode it for seeking: a keyframe every second, a constant 30 fps, 2400px wide at
  most.** A seek decodes from the keyframe before it, so the gap between keyframes is what
  dragging the seek bar costs. At ffmpeg's default of one every 250 frames, a 3182px clip
  at High level 6.0 showed 3 or 4 of 41 positions during a drag. The Object Detection clip,
  2400×1460 (the frame at its widest on a 2x screen, like the poster) at 30 fps with a
  keyframe every 30 frames, shows 39 to 41 and lands at level 5.0, which hardware decoders
  take. It is 46 MB: a keyframe every 2 s made it 32 MB and showed 20 to 31. From the
  screen recording, never from an earlier export:

  ```sh
  ffmpeg -i recording.mov -vf "fps=30,scale=2400:1460:flags=lanczos" \
    -c:v libx264 -preset slow -crf 22 -profile:v high -pix_fmt yuv420p \
    -g 30 -an -movflags +faststart clip.mp4
  ```

- **A changed clip gets a new file name** (`-v2`), and `demo.src` moves with it. A Cache
  Rule on the zone (hostname `media.vukcvetkovic.com`) keeps every file there for a year,
  at the edge and in the browser, and a purge only reaches the edge: a clip replaced under
  its old name stays old for anyone who has already played it.
- The custom domain, not the `r2.dev` address: that one is rate-limited and not cached.

### Deploying

**Nothing in this repository runs the deploy.** There is no `deploy` script and no CI
workflow.

**pnpm is the package manager**, the version in `packageManager` in
[package.json](../package.json), and [pnpm-lock.yaml](../pnpm-lock.yaml) is the only
lockfile: Cloudflare's build picks its package manager from the lockfile, so a second one
would leave it to choose. pnpm runs no dependency's install script unless it is named in
`pnpm.onlyBuiltDependencies`, which lists esbuild and workerd, the two whose scripts it
held back on the first install. A new dependency that needs one shows up as a warning on
`pnpm install` and goes into that list. `wrangler` is a dependency and `pnpm generate-types` calls `wrangler types`,
which writes `worker-configuration.d.ts` - a file [tsconfig.json](../tsconfig.json) names in
`include` and which is not checked in. That is harmless: `include` tolerates a missing path
where `files` would not, and `astro check` passes without it.

**[.nvmrc](../.nvmrc) is the Node that Cloudflare's build installs**, and it is the one the
site is built with locally, 24.22.1, so a build there runs on what was checked here. It
follows the newest security release of the Active LTS line, so a Node security release is a
one-line change here and a push.
`engines` in [package.json](../package.json) stays at `>=22.12.0`, Astro's own floor. At
22.12.0 the install warns `EBADENGINE` for `undici@8`, which asks for 22.19 and comes in
through Astro's font API (`unifont`). The site loads its font from `@fontsource`, so that
code never runs, and the pin is what keeps the warning out of the log.

**The custom domains are the only way in.** [wrangler.jsonc](../wrangler.jsonc) sets
`workers_dev` and `preview_urls` to `false`, so a deploy switches off
`vukcvetkovic-web.<account>.workers.dev` and the per-version preview URLs, which wrangler
otherwise keeps live for a Worker with no `routes`: a second copy of the whole site.
⚠️ **The domains stay in the dashboard (§5), not in wrangler.jsonc.** Wrangler replaces the
Worker's whole set of custom domains with the list given there (`override_scope: true` in
its `publishCustomDomains`), so a list without www would delete www's DNS record and every
old www link with it. With nothing for wrangler to attach, the deploy log says
`No targets deployed for vukcvetkovic-web`, and that is expected.

---

## 6. The sitemap carries a trailing slash by hand

Sixty URLs: the home page, the project index, one page per project, the game index
and one page per game, across four locales, with the 404 pages excluded. Every entry
ends in a slash, and that agrees with the `<link rel="canonical">` on the page itself - but
only because the `serialize` hook in [astro.config.ts](../astro.config.ts) puts it there.

⚠️ **`@astrojs/sitemap` adds the slash in exactly one case, and it is not this one.** The
branch reads:

```js
if (config.trailingSlash === "never")                                   // leaves it bare
else if (config.build.format === "directory" && !newUrl.endsWith("/"))  // adds the slash
else                                                                    // leaves it bare
```

`build.format` is `'preserve'` here, for the 404 pages (§3), so that middle branch never
runs. Astro's own `trailingSlash` is no help either: only `'never'` is read, and `'always'`
falls through the same `else`. Without the hook every `loc` comes out bare while the pages
claim the slashed form is canonical, which hands crawlers one URL and tells them a different
one is authoritative.

Two details of the hook are load-bearing:

- **`item.links` needs the same treatment as `item.url`.** `links` holds the hreflang
  alternates and carries the same bare strings, so fixing only `url` leaves every page
  pointing its alternates at the unslashed form.
- **The check for an existing slash is not redundant.** The root URL already ends in one, and
  without the check the home entry came out as `https://vukcvetkovic.com//`.

The extension test is the same one `localizePath` uses, so both sides settle on one rule: a
trailing slash for a directory route, nothing for anything that looks like a file.

**After changing anything about routing or locales, read `dist/client/sitemap-0.xml`.** It is
the one output nothing else checks - the 404 exclusion depends on the locale being registered
([content-and-i18n.md §6](./content-and-i18n.md#6-adding-a-locale)), and the slash depends on this hook.

---

## 7. `robots.txt` is generated

[src/pages/robots.txt.ts](../src/pages/robots.txt.ts) is an `APIRoute` rather than a file in
`public/`, for one reason: the sitemap URL is the line that can go stale, and a copy in
`public/` would have been the **third** place the domain is written down after `site` in
[astro.config.ts](../astro.config.ts) and `url` in [src/site.ts](../src/site.ts).
Generating it means the URL comes from the same `Astro.site` the sitemap integration uses,
so the file and the sitemap it points at cannot disagree.

Prerendered like everything else, so it is a plain static file on Cloudflare.

`Allow: /` is redundant - with no `Disallow` line everything is crawlable - and is there to
state the intent rather than leave it inferred from an absent rule.

---

## 8. Open items

| # | Item | Severity |
|---|---|---|
| 1 | **The adapter declares a `SESSION` KV binding that nothing in [wrangler.jsonc](../wrangler.jsonc) asks for.** `astro build` logs `Enabling sessions with Cloudflare KV with the "SESSION" KV binding` and the generated `dist/client/wrangler.json` carries `kv_namespaces: [{ binding: "SESSION" }]` with no namespace id. No route is on-demand, so no session is ever read. A real deploy (Workers Builds) accepts it and its log lists `env.SESSION` under the Worker's bindings, but that line is the config: `wrangler versions view` shows the deployed version with no bindings, and `wrangler kv namespace list` shows the account with no namespace. Nothing is provisioned and nothing is attached. | harmless |

---

## Changelog

- 2026-12-25 - a sixth project, Gym, takes the build to 68 pages, 60 share cards and 64 sitemap
  URLs, with seven more clips on R2 (§5).
- 2026-12-23 - a fifth project, BounceReel, takes the build to 64 pages, 56 share cards and 60
  sitemap URLs. Its seven clips are on R2, and §5 says why a Worker's assets cannot serve
  video to Safari.
- 2026-10-30 - pnpm replaces npm, with `packageManager`, `pnpm.onlyBuiltDependencies` and one
  lockfile, and `@resvg/resvg-js` is kept out of the dev server's pre-bundling. The newer
  minifier it installed takes Memory to 4.4 KB gz, Four in a Row to 6.1 and the shared chunk to 1.6.
- 2026-10-23 - `workers_dev` and `preview_urls` off, so the custom domains are the only way
  in; why the domains stay out of wrangler.jsonc.
- 2026-10-23 - the `SESSION` binding checked against a real deploy: nothing provisioned or
  attached (§8).
- 2026-10-23 - `npm audit fix` (Astro 7.4, wrangler 4.152, vite 8.3.5, sharp 0.35.5): the
  newer minifier takes the cube's engine to 11.1 KB gz.
- 2026-10-23 - `.nvmrc` pins Node 24.22.1, the Active LTS release with the October 2026
  security fixes (a Brotli decoder RCE, TLS hostname checks) that 22.23.2 does not have.
- 2026-10-03 - Four in a Row's engine is 6.2 KB gz, with the board shut through the bounces
  of the disc that ends a game.
- 2026-10-02 - the cube's engine is 11.0 KB gz, with a press that ends when its release goes
  astray and no turn after a solve.
- 2026-10-02 - `http://` and `www.` redirect to `https://vukcvetkovic.com`, through Always
  Use HTTPS and a Redirect Rule in the Cloudflare dashboard (§5).
- 2026-10-02 - every response carries the security headers from `public/_headers`: HSTS,
  nosniff, the referrer policy, no framing, a permissions policy and a CSP without hashes (§5).
- 2026-10-02 - `.nvmrc` pins Node 22.23.2, the local version, so Cloudflare's build matches
  it and the `undici` engine warning is gone (§5).
- 2026-10-02 - the Object Detection demo clip is re-encoded for seeking, 2400×1460 at
  30 fps with a keyframe every second, 46 MB, and replaced under its old name (§5).
- 2026-09-30 - every project, game and index shares a card of its own in each language,
  drawn after the build by the `shareCards` integration (§2, §5).
- 2026-09-28 - the Object Detection demo clip is served from R2 on media.vukcvetkovic.com,
  cached for a year by a Cache Rule, and its poster is a ninth webp in the build (§5).
- 2026-09-28 - the ⌘K command menu is a fifth inline block, about 4.8 KB (1.9 KB gz) in all.
  CSS per page measured again, and the home page draws the games small rather than showing
  the thumbnails, which cost it 25 KB gz.
- 2026-09-28 - the theme toggle spreads the new theme from the button through a view
  transition, so the four inline blocks are about 2.6 KB (1.1 KB gz).
- 2026-09-27 - the theme script and the toggle point the `theme-color` tags at a chosen
  theme, so the four inline blocks are about 2 KB (0.9 KB gz). The two tags moved above the
  theme script.
- 2026-09-27 - the redesign splits the CSS by page area (`home.css`, `project.css`,
  `flow.css`, `notfound.css` beside the games' files), so a page carries 9 to 14 KB gz of it
  and the games index 31.5 KB. The Latin font is preloaded, the portrait ships at three
  widths, and the header's V mark is two small webp files generated from the touch icon.
  No route or URL changed.
- 2026-09-24 - a seventh game and its route pair, `/games/four-in-a-row/`, taking the
  build to 60 pages and the files in `_astro` to nine. Its engine is 6.1 KB gz.
- 2026-09-24 - the cube's engine is 10.9 KB gz, with the drag reading rows along the face.
- 2026-09-24 - the cube's hints: its engine is 10.8 KB gz, and the planner is an eighth
  file of 4.4 KB, fetched only when a hint is first asked for (§5).
- 2026-09-24 - each game's CSS moved out of global.css into its own file under
  `src/styles/games/`, inlined only where that game is shown. A page with no game went from
  27 KB gz of CSS to 9 KB (§5).
- 2026-09-24 - a sixth game and its route pair, `/games/cube/`, taking the build to 56 pages
  and the sitemap to 52 URLs. `_astro` now holds seven JavaScript files, the cube's engine
  8.0 KB gz (§1, §5).
- 2026-09-23 - Accretion's engine is 5.3 KB gz, from 3.5 KB, for a rewritten solver, the
  drawing between steps, the merge animation and the sky's parallax. The sky itself is
  markup on the Accretion page only (§5).
- 2026-09-23 - every game has sound and a burst on a win, from two modules shared the way
  the record is. They land in the record's chunk rather than a file each, since all five
  games import all three, which takes that chunk from 0.4 KB to 1.7 KB and leaves `_astro`
  at six files (§5).
- 2026-09-23 - a fifth game and its route pair, `/games/memory/`, taking the build to 52
  pages and the sitemap to 48 URLs. `_astro` now holds six files. The route table gained
  Battleship's row as well, which it had been missing since that game was added (§1, §5).
- 2026-09-11 - a third game and its route pair, `/games/accretion/`, taking the build to 44
  pages and the sitemap to 40 URLs. `_astro` now holds four files, and this is the first
  route on the site that runs on every frame (§5).
- 2026-09-11 - a second game and its route pair, `/games/minesweeper/`, taking the build to
  40 pages and the sitemap to 36 URLs. `_astro` now holds three files: an engine per game
  and the record module they share (§5).
- 2026-09-11 - the site reads its first environment variable. `PUBLIC_GAME_SIGN_KEY` is
  optional, signs the stored 2048 record, and falls back to a literal when it is unset (§5).
- 2026-09-11 - a games section: `/games/` and `/games/2048/`, six route pairs in all,
  taking the build to 36 pages and the sitemap to 32 URLs. `/games/2048/` is also the first
  page on the site to request a JavaScript file: 2.7 KB gz in `_astro`, on that route and
  its three twins only. ⚠️ Games are **not** a `[slug]` route, unlike projects, and §1
  records why.
- 2026-09-10 - the build config is `astro.config.ts` and imports `locales` from
  src/i18n/types.ts, so the list is written down once and adding a language can no
  longer fail silently. Closes the old open item 1.
- 2026-09-09 - the four home pages carry `Person` and `WebSite` JSON-LD, built from
  `site.ts` and the dictionary rather than written out by hand (§2).
- 2026-09-09 - the stylesheet is inlined into every document, so `/_astro` holds no CSS
  file and nothing render-blocking precedes the first paint (§5).
- 2026-09-08 - a fourth project takes the build to 28 pages and the sitemap to 24 URLs.
- 2026-09-08 - a third project takes the build to 24 pages and the sitemap to 20 URLs.
- 2026-09-08 - a second project takes the build to 20 pages and the sitemap to 16 URLs.
- 2026-09-08 - the sitemap emits trailing slashes, matching the canonical tags (§6).
- 2026-09-08 - first version of this page.
