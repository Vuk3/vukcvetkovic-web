# Content and i18n

Every word on the site is either a **fact** in [src/site.ts](../src/site.ts) or **prose**
in one of the four dictionaries under [src/i18n/](../src/i18n/). The type system stitches
the two together: ids are keyed off the dictionary, technology names off a mark registry,
and every translated locale off English, so most content mistakes fail `astro check`
rather than rendering a gap.

> [docs/README.md](./README.md) is the map, but **you should not need it to work on
> content** - everything below is self-contained. The rules that apply while editing a
> dictionary are in [src/i18n/CLAUDE.md](../src/i18n/CLAUDE.md).

---

## 0. Working on content

| I need to change… | Touch |
|---|---|
| wording in one language | that locale's file: [en.ts](../src/i18n/en.ts) · [sr.ts](../src/i18n/sr.ts) · [fr.ts](../src/i18n/fr.ts) · [de.ts](../src/i18n/de.ts) |
| **the shape of the dictionary** (a new key) | [en.ts](../src/i18n/en.ts) first, then all three others - `Dict` is derived from English (§2) |
| a name, email, social URL, employer, period | [src/site.ts](../src/site.ts) - the `site` object at the bottom |
| a skill group or the technologies in it | `skillGroups` in [src/site.ts](../src/site.ts) + a group name in every dictionary |
| **a technology's icon or brand colour** | [src/tech.ts](../src/tech.ts) - §4 |
| a service's tags, or where the site shows it done | `services` in [src/site.ts](../src/site.ts), by position against `services.items` in the dictionaries: `tech` and a `proof`, either `{ project }` or `{ role }` |
| which project a degree's thesis was | `thesis` on the degree in `education` in [src/site.ts](../src/site.ts), left out while it has none, with the thesis's label as `education.degrees.<id>.thesis` in every dictionary, there on every degree so the dictionary keeps one shape |
| a project's measured result on its card | `outcome` on the project in [src/site.ts](../src/site.ts) (the figure, what it is compared with, the digits and a unit), with its words as `projects.outcomes.<id>` in every dictionary, `{from}` where the compared figure goes |
| a project's demo clip | `demo` on the project in [src/site.ts](../src/site.ts): the clip's URL on media.vukcvetkovic.com, its poster imported from src/assets, and the clip's width and height. The section's name is `projects.detail.demo` in every dictionary. Hosting: [routing-and-deploy.md §5](./routing-and-deploy.md#5-cloudflare-and-what-actually-ships) |
| the figures, the videos or the product's pages a project shows | `figures`, `reels` and `screens` on the project in [src/site.ts](../src/site.ts), with their words as `projects.figures.<id>` and as `reels` and `screens` under the project in every dictionary, in the same order. The heading over the videos is `projects.reelLabels.<id>` - §5.2 |
| a project, its stack, its results table | `projects` in [src/site.ts](../src/site.ts) + `projects.items` in every dictionary - §5 |
| **add or remove a language** | five places, every one checked by the compiler - §6 |
| how a locale prefix is put onto a path | `localizePath` in [src/i18n/utils.ts](../src/i18n/utils.ts) - and read [routing-and-deploy.md](./routing-and-deploy.md) first, it is coupled to `build.format` |

**Read §6 before adding a locale.** Nothing auto-discovers one, but the compiler does
walk you through every place it has to go.

---

## 1. The split: facts versus prose

| | [src/site.ts](../src/site.ts) | [src/i18n/*.ts](../src/i18n/) |
|---|---|---|
| Holds | name, email, social URLs, company names, periods, slugs, years, technology lists, the results table | everything a reader reads as a sentence, plus labels and meta titles |
| Written | once | four times |
| Test | does it read identically in all four languages? | would a translator change it? |

Three entries sit on the surprising side of that line, and all three are deliberate:

- **`company` is a fact, `school` is prose.** "Ncoded Solutions" is the same word
  everywhere, but the faculty is "Elektronski fakultet" in Serbian, so `education` in
  [src/site.ts](../src/site.ts) carries only the period and the school name lives in each
  dictionary.
- **A game's slug and its status are facts, its name is not.** An entry in `site.games`
  carries a `slug` - a URL, the same in every locale - and a `status`, because whether a
  game is finished does not change with the language either. Only the word for it does,
  and that sits in `games.status`. The title sits in
  `games.items.<id>.name` in each dictionary. The title was a fact while 2048 was the only
  game, on the argument that it reads the same in four languages, and that argument was
  only ever true of that one title: Minesweeper is Minolovac in Serbian and Démineur in
  French. Writing "2048" out four times is what the rule costs, and it is cheaper than a
  Serbian page with an English game on it. The page title is still composed -
  `${dict.games.items.minesweeper.name} - ${site.name}` in the route - rather than a
  `metaTitle` per locale.
- **A results table is split, not sorted onto one side.** The figures are
  language-neutral and live in [src/site.ts](../src/site.ts), while every word in the
  table - the column heads and the row labels - lives in the dictionaries, because whether
  a head needs translating depends on the project. See §5.1.

Periods are written open-ended - `"2024 -"` - rather than "2024 - Present", because
"Present" would be an English word sitting in the language-neutral file.

The `current: true` flag on a role is not styling metadata that could live in CSS: it
drives `data-current` on the period, which is the one place on the homepage the accent
colour is used a second time. Astro renders `false` as `data-current="false"`, which
`[data-current]` would still match, so [Experience.astro](../src/components/Experience.astro)
passes an empty string or `undefined`, never the boolean.

⚠️ **`hero.role` is not the current role's title, and must not be derived from it.** The
pill over the name is how he describes the work as a whole (software engineer), while
`experience.roles.ncoded.role` is the title he holds at that employer (backend developer).
The Person JSON-LD reads the second, because `jobTitle` sits next to `worksFor` and the
two are read as a pair.

---

## 2. The dictionary contract, and its one hole

[src/i18n/types.ts](../src/i18n/types.ts) derives the contract from English:

```ts
export type Dict = typeof import('./en').default;
```

`sr.ts`, `fr.ts` and `de.ts` are each annotated `: Dict`. So **English is the source of
truth for the shape**: a key that is missing, misspelled, or the wrong kind of value fails
`astro check`, and therefore fails `pnpm build`.

⚠️ **Array lengths are not part of that contract.** A locale may carry two paragraphs
where English carries three, or four service items where English has four titles, and
nothing errors - the page simply renders fewer. All 78 array paths currently match across
the four locales, and there is no check that keeps them matching. If you add a bullet in
English, add it in three other files or the page quietly gets shorter in three languages.

`getDict` in [src/i18n/utils.ts](../src/i18n/utils.ts) **falls back to English** for an
unknown locale rather than throwing, via `resolveLang`. That fallback is unreachable from
the routes as written - every page resolves `lang` from a `getStaticPaths` param drawn
from `prefixedLocales` - so if you ever see English copy under a prefix, the bug is
upstream in the params, not here.

Note that `Astro.currentLocale` is **not used anywhere in the codebase**. Locale comes
from the route param, narrowed by `resolveLang`. That matters for §6.

---

## 3. Ids are round-tripped through the dictionary

[src/site.ts](../src/site.ts) does not declare its own id unions. It reads them back out of
the dictionary:

```ts
type SkillGroupId = keyof Dict["skills"]["groups"];
type RoleId       = keyof Dict["experience"]["roles"];
type DegreeId     = keyof Dict["education"]["degrees"];
type ProjectId    = keyof Dict["projects"]["items"];
type StackGroupId = keyof Dict["projects"]["stackGroups"];
```

The consequence is the useful part: **adding an entry to `site.ts` without adding its copy
to `en.ts` is a type error.** The id is the join key between the two files, and it cannot
name something that has no copy behind it. Going the other way is not an error - copy with
no entry pointing at it is simply unused.

---

## 4. The mark registry types every technology name

[src/tech.ts](../src/tech.ts) is an object of icon definitions closed with `satisfies
Record<string, TechIcon>`, and `TechName` is `keyof typeof techIcons`. `satisfies` rather
than an annotation is what keeps the keys a literal union instead of widening to `string`.

Every technology list in [src/site.ts](../src/site.ts) - skill groups, a project's `tech`
row, a project's grouped `stack` - is typed `TechName[]`. **So a technology with no mark
behind it fails `astro check` rather than rendering a gap.**

Three things about the registry are not obvious from reading it:

- **Icons are imported from `simple-icons`, not pasted.** It is a devDependency and Vite
  tree-shakes it, so only the marks actually referenced reach the bundle. No image file is
  involved, which is the point: a path taking `currentColor` works in both themes and costs
  no request.
- **Fifteen of the 46 entries have no free brand mark** and use a lucide outline quoted as
  path data instead. Amazon and Microsoft had theirs removed from simple-icons over
  trademark, SQL is a standard rather than a product, and Tkinter, Pyshark and Matplotlib
  simply have none, and neither do Web Audio, IndexedDB, Service Worker, D1, R2 and Durable Objects. The four Microsoft
  ones all take the .NET violet and Cloudflare's three the Workers' orange, which keeps each
  a family, and every outline takes a glyph none of the others use. `stroked: true` is what
  switches [TechIcon.astro](../src/components/TechIcon.astro) from a fill to a stroke.
- **`darkHex` exists because a brand colour that carries on paper can close up on the
  dark ground** - 25 of the 46 entries need one. `hex` is the light-mode colour and
  `darkHex` the substitute. Seven entries have **no `hex` at all** and so sit at the text
  tone: `SQL`, `Tkinter`, `Pyshark`, `Matplotlib`, `Web Audio`, `IndexedDB` and
  `Service Worker` have no published colour
  to borrow, and a guessed one would be the only invented value in the file. Paddle is the
  one the other way round: its yellow is 1.4:1 on white, so `hex` is a dark gold and
  `darkHex` is the brand's own.
  [TechIcon.astro](../src/components/TechIcon.astro) emits them as one
  `--brand: light-dark(<hex>, <darkHex>)` custom property. Where `light-dark()` is
  unsupported the property is invalid at computed-value time and the icon inherits the text
  colour, which is the correct fallback rather than a broken one.

`getTechIcon(name)` exists only to widen the return type. Indexing `techIcons` directly
gives each value's own narrow type, so `.hex` would not exist on the five uncoloured
entries. Call the function.

### Adding a technology

1. Add the key to `techIcons` in [src/tech.ts](../src/tech.ts). Import the mark from
   `simple-icons` if it has one, otherwise quote a lucide outline as a string and set
   `stroked: true`.
2. Check the brand colour on the dark ground. If it closes up, add a `darkHex`.
3. Name it in a `skillGroups` entry or a project `stack` group in
   [src/site.ts](../src/site.ts).

A skill group's name needs copy under `skills.groups.<id>.name` in all four dictionaries.
A project stack group's name needs copy under `projects.stackGroups.<id>`, which is a plain
string rather than an object.

---

## 5. Adding a project

A project is one entry in [src/site.ts](../src/site.ts) plus its copy in four dictionaries.
No layout changes: the homepage deck, the index and the detail page are all frames that
take whatever is in the array.

**In [src/site.ts](../src/site.ts)**, add to `projects`. The array is the order they are shown
in everywhere. The two that are products with users lead it, BounceReel first and Gym after it:

| Field | Notes |
|---|---|
| `id` | the key under `projects.items` in the dictionaries. Must exist there first, or it is a type error (§3) |
| `slug` | last path segment under `/projects/`. Drives `getStaticPaths` in all four project routes |
| `year` | shown on the project's card and as the figure in its page's title block |
| `hue` | `cobalt`, `berry`, `amber`, `green`, `cyan` or `red` - the colour its card and its page are drawn in (`[data-hue]` in global.css). Six projects use the six, and a seventh repeats one or adds a hue to `ProjectHue`, `--hue-*` (a light and a dark value) and `[data-hue]`, and to `readHues` in [src/og/cards.ts](../src/og/cards.ts) |
| `tech` | the short identifying list, as tags under the drawing on the project's card |
| `stack` | the full list, grouped by **service** rather than category. Only the detail page shows it. A group's optional `source` is that service's own repository, for a project split across several, and puts a link on its tile |
| `flowShape` | `roundTrip` or `pipeline` - the topology of the request diagram, see below |
| `flowTech` | which technologies each node of the request diagram runs on: `{ entry, core, branches, exit }`, each a list of `TechName`. An empty list is a real answer - the node runs on nothing and shows no marks. ⚠️ The diagram **throws at build** if `branches` has a different length from the dictionary's `flow.branches`, or if a name is not in this project's `stack` |
| `results` | optional. Omit it and the results section does not render |
| `product` | optional. `true` for a product with users of its own, which changes the icon beside its context |
| `figures`, `reels`, `screens` | optional, see §5.2 |
| `links` | `{}` hides both links. Filling either `live` or `source` makes that one appear. A project whose stack groups carry `source` links each of those services by name instead of one Source, so it leaves `links.source` empty |

**In each of the four dictionaries**, add the matching entry under `projects.items`.

⚠️ **Every entry under `projects.items` must carry the same keys, even where a project has
nothing to say.** `Dict` is derived from `en.ts`, so a second project with a different
shape turns every access on the detail page into a union and breaks the component that
renders both. Use an empty array, not a missing key.
[ProjectDetail.astro](../src/components/ProjectDetail.astro) checks `.length > 0` on
`overview`, `steps`, `features`, `dataset`, `results`, `takeaway`, `reels` and `screens` and
skips the section, so an empty array renders nothing and costs nothing.

Two shapes are not free-form:

- **`flow`** is the copy behind the request diagram, **named by role rather than by
  position**:

  | Key | What it names | Drawn as |
  |---|---|---|
  | `entry` | where the run starts | a terminal tile |
  | `entryLabel` | the payload on the way in | a label riding beside the line, or nothing if empty |
  | `core` | the one address the run passes through | the ink tile, the strongest node |
  | `branches` | `{ title, badge }` per parallel service | white tiles in a lane, the badge in the platform monospace |
  | `exit` | where the answer lands | a terminal tile |
  | `exitLabel` | the payload on the way back out | a label beside the returning line |
  | `exitNote` | something true *about* the output | a footnote in the exit tile, never a stage of its own |

  ⚠️ **The topology is a fact and lives in [src/site.ts](../src/site.ts), as `flowShape`.**
  `roundTrip` comes back to the terminal it started from, so its `exit` is empty and the
  diagram draws one terminal with a payload on each side; `pipeline` ends somewhere else, so
  `exit` names it and `exitLabel` is empty. Inferring the shape from an empty `exit` would
  put the topology of the drawing at the mercy of a translation, which is why it does not.

  What is fixed is the shape itself: one fan-out into one lane, and one gather-in. A project
  that forks twice, or not at all, needs
  [ArchitectureDiagram.astro](../src/components/ArchitectureDiagram.astro) and
  [flow.css](../src/styles/flow.css) extended rather than the data bent.

  The marks on each node are not copy: they are `flowTech` in [src/site.ts](../src/site.ts),
  because a technology name reads the same in four languages.

  `projects.flowCaptions` holds the four captions the diagram sets at the top of its tiles -
  entry, orchestration, in parallel, output. They are shared by every project because they name
  what a stage *is*, and they are the only diagram copy that is not per-project.
- **The results table splits down the middle: numbers in
  [src/site.ts](../src/site.ts), every word in the dictionaries.** See §5.1.

### 5.1 The results table

Only a project that has a measured comparison carries `results`. Omit it and the section
does not render.

The split exists because two projects with a table answer the same question differently. `Precision`
and `mAP@0.5` are the terms the field uses and go untranslated in all four languages, while
`Mode`, `Sequential` and `Encryption (s)` plainly do not - so which column heads need a
translator is a **per-project** question, and the dictionary is where that gets decided.

| Where | What |
|---|---|
| [src/site.ts](../src/site.ts) | `formats`, one per figure column, and `rows[].values`, the figures themselves |
| the four dictionaries | `results.columns`, `results.rows`, `results.notes` |

⚠️ **Four lists have to stay aligned and nothing checks any of them.** `formats` and every
row's `values` are one entry per figure column. `columns` carries **one more** than that -
the head for the row-label column itself. `rows` is one label per row of figures. Get any
of them out of step and the page renders happily with numbers under the wrong headings.

`formats` picks the printing, and the precision is part of the claim rather than a display
preference:

| Format | Prints | Used for |
|---|---|---|
| `count` | a plain integer | annotation counts, file counts |
| `ratio` | exactly three fraction digits | metrics, where `0.800` and `0.8` are different statements |
| `seconds` | exactly two | a stopwatch reading, at the precision the run reported |

Numbers are stored raw and formatted per locale in the component with `Intl.NumberFormat`,
so `17942` prints as `17,942` in English and `17.942` in Serbian and German, and `68.91`
becomes `68,91` outside English. `null` in `values` prints as `-`.

`copy.metaTitle` and `copy.metaDescription` are passed to `Base` by the route, not by the
component, in all four project routes.

### 5.2 A project shown rather than drawn

Three optional fields are for a project that has something to look at. BounceReel and Gym
fill them. Each keeps its files or figures in [src/site.ts](../src/site.ts) and its
words in the dictionaries, joined **by position**, and a different length on the two sides
throws at build.

| Field | In site.ts | In every dictionary |
|---|---|---|
| `figures` | three figures as they print, the same in every language | `projects.figures.<id>`, the word under each |
| `reels` | three videos, ones the project makes (BounceReel) or recordings of it on a phone (Gym): `slug`, `loop` (the card's), `clip` (the page's) and `poster`. The second is the one in front on the card | `reels` under the project, a `title` and a `body` each, and `projects.reelLabels.<id>`, the heading they stand under |
| `screens` | pages of the product, 1600x1000 each and an even number of them, since they are set two to a row | `screens` under the project, a `title` and a `body` each |

`reels` also decides the project's picture: its card and its share card show the videos in
three phones where another project has its request drawn. The request stays on the page, so
`flow`, `flowShape` and `flowTech` are filled in either way.

- ⚠️ **A reel's `slug` is its poster's file name** under `src/assets/<project slug>/`. The
  share card reads the file by that path, outside Astro's image pipeline.
- **A video's name is in the dictionaries even where it is the same word in all four**, as the
  games' titles are: "Ball Race" is, and "A workout" is not.
- ⚠️ **Gym's exercise count is written twice**: `figures` in site.ts and the copy in every
  dictionary both say 91. The app's list is `EXERCISES` in its own repository, and one that
  joins it changes both.
- **Gym's figure is a derivative of Z-Anatomy under CC BY-SA 4.0**, so its copy names the atlas
  and the licence in `features`. That line stays for as long as the figure is shown.
- The clips are on R2: sizes and encode settings are in
  [routing-and-deploy.md §5](./routing-and-deploy.md#video-lives-on-r2-not-in-the-repo).
- `projects.index.intro` speaks for every project, so it has to stay true of one that shows
  screenshots and one that has none.

---

## 6. Adding a locale

There is no auto-discovery, but **the compiler now walks you through the whole list.**

Adding a locale `xx` touches five places, and widening `locales` in
[src/i18n/types.ts](../src/i18n/types.ts) is the one to do first: it widens `Lang`, which
turns every `Record<Lang, …>` map below it into a type error until it is filled in. An
incomplete registration fails `astro check`, so it fails `pnpm build`.

| # | Where | File | Checked? |
|---|---|---|---|
| 1 | the new dictionary, annotated `: Dict` | `src/i18n/xx.ts` | ✅ every key against English |
| 2 | `locales` | [src/i18n/types.ts](../src/i18n/types.ts) | — the source. Widens `Lang` |
| 3 | `ogLocales` | [src/i18n/types.ts](../src/i18n/types.ts) | ✅ `Record<Lang, string>` |
| 4 | `dictionaries` | [src/i18n/utils.ts](../src/i18n/utils.ts) | ✅ `Record<Lang, Dict>` |
| 5 | `languageNames` | [src/site.ts](../src/site.ts) | ✅ `Record<Lang, string>` |

`ogLocales` is separate from `locales` because Open Graph wants a full code (`de_DE`) where
hreflang takes the bare tag (`de`). `languageNames` holds autonyms - shown in their own
language in every locale, so never translated.

### The build config is not a sixth place

[astro.config.ts](../astro.config.ts) needs the list twice, for `i18n.locales` and for the
`sitemap` integration's map, and **it imports both from `types.ts`** rather than repeating
them. The file is `.ts` for exactly that reason, and tsconfig's `include` covers the repo
root, so `astro check` reads it too.

That matters because the failure it removes was silent and cost only SEO. A locale absent
from the config still routed correctly, since routing comes from `prefixedLocales` and
`Astro.currentLocale` is unused (§2), and the build stayed clean. What broke was the
sitemap: the locale vanished from every `hreflang` alternate set while its URLs stayed
listed, `@astrojs/sitemap` stopped recognising `/xx/404.html` as a 404 and offered it to
crawlers, and the page HTML disagreed with the sitemap because
[Base.astro](../src/layouts/Base.astro) builds its own tags from `types.ts`. None of it was
visible without reading `dist/client/sitemap-0.xml` by hand.

---

## 7. Adding a game

Five steps, and the compiler names the next one every time. Unlike a project, a game is
not data fed to a shared component - it is a program with a page around it - so two of the
five are code.

1. **`en.ts`, under `games.items`.** A new key with a `name` (the title, in the page head,
   the card and the browser tab), a `tagline` (the line on the index) and whatever copy that
   game's own page needs. ⚠️ Games do **not** share a shape the way
   `projects.items` entries must: each is rendered by its own component, so 2048's `score`
   and `undo` mean nothing to the next one and nothing forces them to appear in it.
2. **The other three dictionaries**, which are now type errors until they match.
3. **[src/site.ts](../src/site.ts)**, a new entry in `games` keyed by the same id, with a
   `slug`, a `status` and the `date` it was written, a day rather than a project's year.
   The title is prose and lives in the dictionaries. `status` is `live` or `beta`, and it is required
   rather than defaulting: it sets the status pill on the card and the badge beside the
   title, and flipping it to `live` is the one line that quiets the one and takes the other
   off. `GameId` is
   `keyof Dict["games"]["items"]`, so a
   registry entry with no copy behind it fails `astro check`, and the id has to be spelled
   the same in both files or neither compiles. Declaration order is the order the index
   lists them.
4. **A component**, `src/components/<Name>.astro`, and its logic under
   `src/games/<slug>/`. It names its own dictionary entry -
   `dict.games.items.<id>` - rather than being handed one, because there is exactly one
   page that renders it. **A thumbnail too**, `src/components/games/Art<Name>.astro`,
   registered in the `art` map in [GameIndex.astro](../src/components/GameIndex.astro) -
   that map is a `Record<GameId, …>`, so a game with no art is a type error rather than a
   card with a hole in it. Make it markup rather than an image: a still of the real thing
   built from the tokens costs nothing to serve and follows the theme.
5. **A route pair**, `src/pages/games/<slug>/index.astro` and its `[lang]` twin, both
   rendering that component. ⚠️ **Not a `[slug]` route.** Projects share one because every
   project page is the same page; a `[slug]` route for games would resolve a component out
   of a map and put every game's script into every game's bundle. Two files per game is the
   price of each game paying only for itself.

Beyond that map, the index needs no editing -
[GameIndex.astro](../src/components/GameIndex.astro) iterates the registry into a grid three
cards wide.

**Keeping a best score is already written.** `scoreRecord(name, plausible)` in
[games/record.ts](../src/games/record.ts) owns the storage key and the signature, and the
game supplies one predicate saying what its own scoring could have produced. Do not write
a second copy of it, and read the warning at the top of that file before describing it to
anybody as protection - see
[design-system.md §9](./design-system.md#9-the-game-boards-and-the-one-place-the-palette-opens-up).

---

## 8. What throws, what warns, what falls back silently

**Fails `astro check`, so fails `pnpm build`:**

- a key missing, misspelled or the wrong shape in `sr.ts`, `fr.ts` or `de.ts`
- an `id` in [src/site.ts](../src/site.ts) with no matching copy in `en.ts`
- a technology name with no entry in [src/tech.ts](../src/tech.ts)
- a `games` entry in [src/site.ts](../src/site.ts) whose id has no copy under
  `games.items`, and the reverse (§7)
- a `Record<Lang, …>` map missing a locale after `locales` is widened
- a picture in `PICTURES` in [games/memory/game.ts](../src/games/memory/game.ts) with no
  name under `games.items.memory.pictures` - the page builds its name map from the module's
  ids, so the missing key is a type error there

**Throws during `pnpm build`:**

- a project whose `flowTech.branches` has a different length from its dictionary
  `flow.branches`, or whose `flowTech` names a technology missing from its own `stack` -
  [ArchitectureDiagram.astro](../src/components/ArchitectureDiagram.astro) checks both
- a project's `reels` or `screens` with a different length from its dictionary's -
  [ProjectDetail.astro](../src/components/ProjectDetail.astro)
- `services` in site.ts with a different length from the dictionary's `services.items`, or
  a proof naming a project or a role that is not there - [Services.astro](../src/components/Services.astro)
- a degree whose `thesis` names no project - [Experience.astro](../src/components/Experience.astro).
  A degree with no `thesis` at all builds, and its tile is its head alone
- a project with an `outcome` and no `projects.outcomes.<id>` in the page's dictionary, or
  with `figures` and a `projects.figures.<id>` of another length -
  [Projects.astro](../src/components/Projects.astro) and
  [ProjectIndex.astro](../src/components/ProjectIndex.astro)

**Silently degrades:**

- a translated array shorter than the English one - the page renders fewer items (§2)
- an unknown locale reaching `getDict` - English copy, no warning (§2)
- a missing `src/assets/portrait.*` - [Hero.astro](../src/components/Hero.astro) globs it
  rather than importing it, so the text placeholder stands in and the build still passes
- a results table whose `formats`, `values`, `columns` and `rows` are out of step - figures
  under the wrong headings (§5.1)
- an unsupported `light-dark()` - the icon falls back to the text colour (§4)
- a memory picture with a name but no symbol in
  [MemorySprites.astro](../src/components/games/MemorySprites.astro) - the card turns over
  onto its ground colour with nothing drawn on it, because a `<use>` pointing at a missing
  id renders nothing and throws nothing
- the three `stars` phrases in the memory copy - indexed by the count, so a locale with two
  announces nothing for three stars

---

## Changelog

- 2026-12-25 - Gym joins as the second project. `ProjectHue` gains `red`, the registry goes from
  41 technologies to 46, a reel's name moves from site.ts to a `title` in the dictionaries, and
  the heading over a project's videos is its own, `projects.reelLabels.<id>` (§5.2).
- 2026-12-23 - BounceReel joins as the first project. A project can carry `figures`, `reels`,
  `screens` and `product` (§5.2), `ProjectHue` gains `cyan`, and the registry goes from 28
  technologies to 41.
- 2026-10-30 - a degree's `thesis` is optional and a degree can be `current`, for the PhD, whose
  dictionary entry carries a `thesis` label all the same.
- 2026-10-08 - every project links to its source. Encryptix and Network Traffic Analyzer are
  one repository each. The thesis is four and Easy Breathe two, so `source` on each of their
  stack groups links every service by name: in the page's head, the homepage deck, the
  index and the service's own tile.
- 2026-10-03 - Four in a Row is `live`.
- 2026-10-02 - the Cube is `live`.
- 2026-10-01 - a copy review across all four dictionaries. The Serbian and German game copy
  takes the formal address the headers set, game names avoid trademarks in English and
  German too (Battleships, Paare finden), English takes the typographic apostrophe, and
  French writes its no-break spaces into the strings.
- 2026-09-29 - a project carries a `hue` in site.ts, the colour its card and its page are
  drawn in, and `hero.location` is new copy in all four dictionaries (§5).
- 2026-09-28 - a project can carry a `demo`, a clip on R2 with its poster in src/assets,
  and the dictionaries gain `projects.detail.demo`.
- 2026-09-28 - a project can carry a measured `outcome`, worded under `projects.outcomes`
  and checked at build. The dictionaries gain `palette` and `games.all`, and lose
  `nav.education`.
- 2026-09-28 - `services` in site.ts gives each service its tags and its proof, and a
  degree names its thesis's project, both checked at build.
- 2026-09-27 - a project gains `flowTech`, the technologies each node of its request
  diagram runs on, which the diagram checks against the branch count and the project's own
  stack at build (§5, §8). The diagram's captions are four, set inside its tiles, and a
  game's status is a pill on its card rather than a ribbon (§7).
- 2026-09-24 - a seventh game, `fourInARow`, last on the index. ⚠️ Its title is not a trade
  name in any language, for the cube's reason: Four in a Row, Četiri u nizu, Quatre en
  ligne and Vier in einer Reihe, since two of the names it is sold under are the everyday
  French and German ones. The four opponents are four steps up - beginner, amateur, master and
  grandmaster in each language - the line read out
  after every disc is a name, a colon and a column so it never has to agree with anything,
  and About and the games index description count seven games in all four languages. The
  add-a-game steps now name the `date` a game carries.
- 2026-09-24 - the cube's `advice` gained `move`: a sentence for a turn and one for a half
  turn, with `{layer}` and `{way}` filled from `layers` and `ways`. ⚠️ The layers are
  written the way the sentence needs them, with the article in French and German and in
  the accusative in Serbian and German, since "Okreni {layer} {way}" is the whole
  sentence. The step sentences were rewritten as reasons, now that the move is said above
  them, in all four languages.
- 2026-09-24 - the cube's copy gained `advice`, a sentence for every kind of move in every
  step of the three methods, keyed by the step and the move as the hint module names them,
  and `won.assisted`. ⚠️ `{piece}` in those sentences is drawn as chips of the piece's
  colours, not written: a colour named in words would have to agree with "edge" or
  "corner" in every language for every combination, and `colours` is only what a screen
  reader hears. The controls line, the third how-to card and a sixth build paragraph say
  what the hints are, in all four languages.
- 2026-09-24 - a sixth game, `cube`, last on the index. Its copy names the puzzles only
  where a name is a word: a cube's tile is its size, which the page composes from the
  module's `size`, and only `pyramid` is prose. `cube` is the word a screen reader hears
  in front of a size, and `hint` has one line per kind of puzzle, since the two are turned
  with different letters. ⚠️ The title is not the puzzle's trade name in any language -
  Cube, Kocka, Cube and Zauberwürfel, the last being the plain German word. About now says
  six games, and the games index description lists the cube, in all four languages.
- 2026-09-23 - the headline is software engineer in the page title, the meta and OG copy,
  the hero and the project index, and the hero lead, the meta description and About were
  rewritten around it in all four languages. `hero.role` is a new key, so the Ncoded role
  keeps its own title, and `public/og.png` was re-rendered with the new label.
- 2026-09-23 - a copy pass over every string in all four dictionaries: filler and obvious
  sentences in the services and project write-ups rewritten, the Serbian, German and French
  reworked where they read as translated English, and Minesweeper's "the other game"
  renamed to 2048 now that there are five.
- 2026-09-23 - Accretion's copy lost `won`, since reaching the Sun no longer opens a panel
  or pauses the game, and its build notes and the rule about the line were rewritten in all
  four languages for the new solver: half a second above the line rather than a second.
- 2026-09-23 - `sound` moved from `games.items.memory` up to `games`, beside `built`, now
  that every game carries the switch. It is one word for five games because it is one
  switch: turning it off in one turns it off in all of them.
- 2026-09-23 - the memory copy gained `sound`, the label on a toggle and so a noun rather
  than an instruction, and one sentence in the write-up saying the sounds are synthesized
  in the browser, in all four languages.
- 2026-09-23 - a fifth game, `memory`, third on the index. Its copy carries `pictures`,
  thirty names **keyed by the ids in the game module** rather than a list joined by
  position the way Accretion's planets and Battleship's ships are - thirty is too many to
  keep in step by counting, and a keyed object makes a missing name a type error (§8).
  `stars` is three phrases rather than a count and a noun, for the plural reason ship
  counts are not a sentence, and `cells.matched` and the two `messages` carry `{name}` the
  way Battleship's `sunk` carries `{ship}`. ⚠️ The same ids join a third file,
  MemorySprites.astro, and nothing checks that join (§8).
- 2026-09-21 - Battleship's level notes and the shots-per-rank line in the how-to-play copy
  carry the re-measured figures: the gunner is about 55 shots where it was 60 and the
  captain about 50 where it was 51. ⚠️ **A note here quotes a number the algorithm owns**,
  so tuning an opponent is a copy change in all four dictionaries or it is a lie on three of
  them. ⚠️ Only the numbers changed, and the first attempt at this changed the wording too -
  the captain's note gained "and never the same way twice", which is true of the search and
  meaningless to a reader who has never seen the search. A note here says how hard an
  opponent is, in the one unit the game is already scored in. What it does belongs in the
  write-up further down the page, and how it does it belongs in the module (§7).
- 2026-09-17 - Battleship's `levels` entries went from a name to `{ name, note }`, and the
  legend over them from the clipped word "Opponent" to an instruction. The note says how
  hard an opponent is rather than how it works, in the number of shots it needs - which is
  the one figure the game is already scored in, so it needs no second scale explaining it.
  Which algorithm is behind a rank stays in the write-up further down the page (§7).
- 2026-09-17 - Battleship's record label carries its unit and its direction: "Fewest shots"
  rather than "Best". ⚠️ It is a count where fewer wins, and a bare number under the word
  "Best" reads as a score where more does - which is exactly what it means on the other two
  games that keep one. The explanation was in the how-to-play copy further down the page,
  which is too late to be read (§7).
- 2026-09-17 - a fourth game, `battleship`. Its copy is the largest of the four and the
  first to carry a message template: `messages.sunk` holds `{ship}` and the game substitutes
  a name out of the five-entry `ships` array, which is the second list here whose length is
  checked against the code (the fleet in the module). ⚠️ The Serbian, French and German
  wordings deliberately say the ship *sinks* rather than that it *is sunk*: krstarica and
  podmornica are feminine while razarač is masculine, so an adjective would be right for two
  of the five and a verb is right for all of them (§7).
- 2026-09-17 - ship counts are not a number in any locale. What is left to place and what
  is still afloat are figures beside a label rather than a sentence with a count in it,
  because "3 ships left" needs three plural forms in Serbian and a different rule again in
  French, and none of the four dictionaries has any machinery for that (§7).
- 2026-09-12 - a game carries a `status`, `live` or `beta`, and Accretion is the first
  `beta`. The two words it can take are `games.status` in the dictionaries and they are the
  same in all four, which the note there explains: "beta" is one loanword everywhere, and
  translating "live" gives "uživo" and "en ligne", both of which say live *play* rather
  than released (§1, §7).
- 2026-09-11 - a third game, `accretion`. Its copy carries a ten-name `planets` array, which
  is the first list in the dictionaries whose length is checked: the game exports the number
  of bodies and the component indexes the names by it (§7).
- 2026-09-11 - a game's title moved from `site.games` into `games.items.<id>.name`, because
  Minesweeper is Minolovac and Démineur while 2048 is 2048. A `site.games` entry is now a
  slug and nothing else (§1, §7).
- 2026-09-11 - adding a game no longer means writing its best score by hand. `scoreRecord`
  in [games/record.ts](../src/games/record.ts) keeps and signs it for every game, and §7
  says what the caller still owns.
- 2026-09-11 - a `games` key in every dictionary and a `site.games` registry beside it,
  joined by id the way `projects` is. It is a `Record` rather than a list, because a game
  is reached by name from its own page instead of being iterated into a shared one. ⚠️
  Entries under `games.items` are **not** required to share a shape, which is the opposite
  of the rule for `projects.items`, and §7 says why.
- 2026-09-10 - adding a locale is five places instead of six: `astro.config.ts`
  imports the list rather than repeating it, so every place is compiler-checked (§6).
- 2026-09-09 - `flow` names its parts by role (`entry`, `entryLabel`, `core`, `branches`,
  `exit`, `exitLabel`, `exitNote`) instead of by position in three arrays, the topology
  moved to `flowShape` in [src/site.ts](../src/site.ts), and `projects.flowCaptions` gained
  the three captions the diagram draws. No copy changed - Encryptix's SHA-512 line is now
  an annotation on its output rather than the terminal the run ends at, which is what it
  always said.
- 2026-09-08 - Easy Breathe added as a fourth project.
- 2026-09-08 - Network Traffic Analyzer added as a third project, and the first with no
  `results` at all, so the section is skipped rather than padded.
- 2026-09-08 - Python replaced C# in the backend skill group, and prose now names
  Node.js with NestJS and Express in parentheses rather than listing them as equals.
- 2026-09-08 - Encryptix added as a second project. The results table moved its words
  into the dictionaries and kept its figures in `site.ts` (§5.1), and `stackGroups` gained
  `client` and `service`.
- 2026-09-08 - first version of this page.
