import type { Dict, Lang } from "./i18n/types";
import type { TechName } from "./tech";
import objectDetectionPoster from "./assets/object-detection-demo.jpg";
import arenaClashPoster from "./assets/bouncereel/arena-clash.jpg";
import ballRacePoster from "./assets/bouncereel/ball-race.jpg";
import bounceReelPoster from "./assets/bouncereel/demo.jpg";
import gameShot from "./assets/bouncereel/game.jpg";
import goalRushPoster from "./assets/bouncereel/goal-rush.jpg";
import homeShot from "./assets/bouncereel/home.jpg";
import libraryShot from "./assets/bouncereel/library.jpg";
import pricingShot from "./assets/bouncereel/pricing.jpg";
import gymBodyShot from "./assets/gym/body.jpg";
import gymPoster from "./assets/gym/demo.jpg";
import gymExercisePoster from "./assets/gym/exercise.jpg";
import gymHomeShot from "./assets/gym/home.jpg";
import gymMovementShot from "./assets/gym/movement.jpg";
import gymPlanShot from "./assets/gym/plan.jpg";
import gymProgressPoster from "./assets/gym/progress.jpg";
import gymWorkoutPoster from "./assets/gym/workout.jpg";

/**
 * Facts, not copy.
 *
 * Anything identical in every language — the name, email, social URLs,
 * employers, dates, technology labels — lives here so it is maintained once
 * instead of four times. Prose lives in src/i18n/{en,sr,fr,de}.ts.
 *
 * The `id` of each entry is its key in the dictionaries, and the id types below
 * are derived from the dictionary itself: adding an entry here without adding
 * its copy to en.ts (and therefore to every locale) is a type error.
 */

type SkillGroupId = keyof Dict["skills"]["groups"];
type RoleId = keyof Dict["experience"]["roles"];
type DegreeId = keyof Dict["education"]["degrees"];
type ProjectId = keyof Dict["projects"]["items"];
type StackGroupId = keyof Dict["projects"]["stackGroups"];
type GameId = keyof Dict["games"]["items"];
type GameStatus = keyof Dict["games"]["status"];

interface SkillGroup {
  id: SkillGroupId;
  /**
   * Typed against the mark registry in src/tech.ts, so a technology listed here
   * with no icon behind it fails `astro check` rather than rendering a gap.
   */
  items: TechName[];
}

interface Role {
  id: RoleId;
  company: string;
  period: string;
  /** The role he holds now, which is the one place the accent earns a second use. */
  current?: boolean;
}

/**
 * One of the services on the homepage, and what backs it. `tech` is what the
 * service is done in, set as its chips. `proof` is where the site shows it
 * done: a project's own page, or a role in Experience where no project is.
 */
interface Service {
  tech: TechName[];
  proof: { project: ProjectId } | { role: RoleId };
}

interface Degree {
  id: DegreeId;
  period: string;
  /**
   * The project the degree's thesis was, which its tile links to. Absent while
   * the degree has none to point at yet, and the tile is then its head alone.
   */
  thesis?: ProjectId;
  /** A degree still under way, which takes the running period a current role has. */
  current?: boolean;
}

/** One row of a project's stack, as a service rather than as a category. */
interface ProjectStackGroup {
  id: StackGroupId;
  items: TechName[];
  /**
   * The service's own repository, where a project is several of them. Every
   * place the project links to its source then links each service by name -
   * the page's head, the homepage deck, the index - and its tile on the
   * project page links to it as well. A project in one repository leaves this
   * out and carries the link once, in `links.source`.
   */
  source?: string;
}

/**
 * How one column's figures are printed. Two projects measure two different
 * kinds of thing, and the precision is part of the claim: three fraction digits
 * because 0.800 and 0.8 do not say the same thing, two on a stopwatch reading
 * because that is what the run reported.
 */
export type ResultFormat = "count" | "ratio" | "seconds";

interface ProjectResultRow {
  /** `null` where a figure was not computed for this row. */
  values: (number | null)[];
}

/**
 * A measured comparison, as numbers only.
 *
 * Every word in the table - the column heads and the row labels - lives in the
 * dictionaries instead, because whether a head needs translating depends on the
 * project: `mAP@0.5` and `Precision` are the same in all four languages, while
 * `Mode`, `Sequential` and `Encryption` are not. Keeping the numbers here and
 * the words there is the same split the rest of this file follows.
 *
 * ⚠️ Three lists have to stay aligned and nothing checks them: `formats` and
 * every row's `values` are one entry per figure column, and the dictionary's
 * `results.columns` carries one more (the row-label head) while its
 * `results.rows` is one label per row here.
 */
interface ProjectResults {
  formats: ResultFormat[];
  rows: ProjectResultRow[];
}

/**
 * What shape the request diagram is, which is a fact about the system rather
 * than a sentence about it.
 *
 * `roundTrip` comes back to the terminal it started from - a client asks and is
 * answered - so the diagram draws one terminal and two payloads. `pipeline`
 * ends somewhere else, so it draws two terminals and the last one is an output.
 *
 * ⚠️ This lives here rather than being read off the copy on purpose. Inferring
 * it from an empty `flow.exit` in the dictionaries would put the topology of
 * the drawing at the mercy of a translation.
 */
export type FlowShape = "roundTrip" | "pipeline";

/**
 * What each node of the request diagram runs on, which is a fact about the
 * system: the React front end is React in every language, and only the words
 * "front end" are copy. So the marks live here and the node titles stay in the
 * dictionaries, the same split as `stack` and `stackGroups`.
 *
 * An empty list is a real answer, not a gap. A capture file, five public
 * endpoints and a folder of encrypted output run on nothing, and the diagram
 * draws those nodes with their role icon and no marks rather than borrowing a
 * technology that is not theirs.
 *
 * ⚠️ Two rules, and the build enforces both in ArchitectureDiagram.astro rather
 * than the type system, because neither can be written as a type over a list:
 *
 *   1. `branches` is one list per entry of `flow.branches` in the dictionaries,
 *      in the same order. A length mismatch throws at build.
 *   2. Every name must already be in the project's own `stack`. The diagram
 *      says where each technology runs, so it cannot introduce one the stack
 *      does not list - a name missing from the stack throws at build.
 */
export interface FlowTech {
  entry: TechName[];
  core: TechName[];
  branches: TechName[][];
  /** Always empty on a round trip, which has no exit node to carry marks. */
  exit: TechName[];
}

/**
 * The colour a project is drawn in: the accent of its card and of its own
 * page, so its request diagram, its step numbers and its result bars are all
 * in it (`[data-hue]` in global.css). Six projects in six hues read as six
 * products of one studio rather than one card six times. Language-neutral,
 * so it lives here with the rest of what a project is.
 */
export type ProjectHue = "cobalt" | "berry" | "amber" | "green" | "cyan" | "red";

/**
 * A video shown playing in a phone: one the project itself makes (BounceReel)
 * or a recording of it on the phone it was made for (Gym). Three of them are
 * the project's picture on its card, where another has its request drawn, and
 * the first thing on its page. The second of the three is the one in front.
 *
 * Both files are 9:16 H.264 with no sound, on the R2 bucket like `demo`
 * (docs/routing-and-deploy.md §5). `loop` is nine seconds at 360x640 for the
 * cards, about 320 KB each, and `clip` the whole video at 540x960 for the
 * page. `poster` is the video's first frame, and all a reader who asked for
 * less motion sees. The name and the line under each on the page are `reels`
 * in the dictionaries, in the same order, which ProjectDetail.astro checks at
 * build, and the section's heading is `projects.reelLabels.<id>` there.
 */
export interface Reel {
  /** The poster's file name under src/assets/<project slug>/, which is how the
      share card reads it: it is drawn outside Astro's image pipeline. */
  slug: string;
  loop: string;
  clip: string;
  poster: ImageMetadata;
}

/** Exported because the pages hand one to the components that render it. */
export interface Project {
  id: ProjectId;
  /** Last path segment of the project's own page, under /projects/. */
  slug: string;
  year: string;
  hue: ProjectHue;
  flowShape: FlowShape;
  flowTech: FlowTech;
  /**
   * The names that identify the project at a glance, for the rows on the
   * homepage and the index. `stack` below is the full list, grouped by which
   * service each name belongs to, and only the project's own page shows it.
   */
  tech: TechName[];
  stack: ProjectStackGroup[];
  results?: ProjectResults;
  /**
   * The one measured result a card leads with, where a project has one: the
   * figure, what it is compared with (`from`), the decimals both are printed
   * to, and a unit. The words round it are `projects.outcomes.<id>` in the
   * dictionaries, with `{from}` where the comparison goes, and a card checks
   * at build that the two come together.
   */
  outcome?: { value: number; from: number; digits: number; unit?: string };
  /**
   * Three figures a card sets in a row where another has its one measured
   * result, for a project whose numbers say what it makes rather than what it
   * improved. Written as they print, the same in every language, with the
   * word for each as `projects.figures.<id>` in the dictionaries.
   */
  figures?: string[];
  /**
   * A screen recording of the project running, shown as its page's Demo
   * section. `src` is the clip, an H.264 MP4 with no sound, served from the
   * R2 bucket behind media.vukcvetkovic.com rather than from the repo (see
   * docs/routing-and-deploy.md), and `poster` a frame of it, in src/assets so
   * the build sizes it. `width` and `height` are the clip's own, which hold
   * the frame's shape before anything has loaded.
   */
  demo?: { src: string; poster: ImageMetadata; width: number; height: number };
  /** Videos of the project, playing on its card and at the top of its page. */
  reels?: Reel[];
  /**
   * Pages of the product as pictures, 1600x1000 each and an even number of
   * them, because they are set two to a row. Their titles and lines are
   * `screens` in the dictionaries, in the same order, checked at build.
   */
  screens?: ImageMetadata[];
  /** A product with users of its own rather than coursework, which is what the
      icon beside its context says. */
  product?: boolean;
  /** Omit or leave empty to hide a link. */
  links: { live?: string; source?: string };
}

/**
 * Grouped skills. Group names are translated, the entries are proper nouns.
 *
 * Node-side first, .NET after it, which is the order Vuk wants read. TypeScript
 * is deliberately absent: naming it next to Node and React states the obvious.
 */
const skillGroups: SkillGroup[] = [
  {
    id: "backend",
    /*
     * Python sits where C# used to. C# was the one entry here that only ever
     * appeared alongside .NET, so it said nothing the entry beside it did not,
     * while Python is a language of its own on this list and carries a project.
     */
    items: ["NestJS", "Node.js", "Express", ".NET", "Python"],
  },
  {
    id: "frontend",
    items: ["React", "Astro"],
  },
  {
    id: "data",
    items: ["SQL", "MongoDB"],
  },
  {
    id: "cloud",
    items: ["AWS", "Docker"],
  },
];

/**
 * Roles, newest first.
 *
 * Periods are open-ended rather than saying "Present", which would be an
 * English word sitting in the language-neutral file and would need translating
 * in four places.
 */
const experience: Role[] = [
  {
    id: "ncoded",
    company: "Ncoded Solutions",
    period: "2024 -",
    current: true,
  },
  {
    id: "novateq",
    company: "Novateq Global",
    period: "2023 - 2024",
  },
];

/**
 * The services, by position: one per entry of `services.items` in the
 * dictionaries, in the same order, which Services.astro checks at build.
 *
 * Each proof is the place on the site the service is already shown. The API
 * work is the object detection gateway and its two services, in Node.js and
 * .NET. A whole feature by one person is Easy Breathe: the schema, the API and
 * the app's screens. No project runs on AWS, so the cloud points at the role
 * where it is done, and the review at the one where the work was taking over
 * a live platform and reading other teams' projects.
 */
const services: Service[] = [
  { tech: ["NestJS", "Node.js", "Express", ".NET"], proof: { project: "objectDetection" } },
  { tech: ["React", "NestJS", "MongoDB"], proof: { project: "easyBreathe" } },
  { tech: ["AWS", "Docker"], proof: { role: "ncoded" } },
  { tech: [], proof: { role: "novateq" } },
];

/**
 * Degrees, newest first. The dates and which project each thesis was live
 * here: the finished degrees' theses are projects on the site, so a degree's
 * tile carries its thesis rather than About repeating it. The PhD has no
 * thesis yet, so it has no `thesis` to name.
 *
 * The school name sits in the dictionaries instead, unlike `company` above: a
 * company name is the same word in every language, while this faculty is
 * "Elektronski fakultet" in Serbian and "Fakultat fur Elektronik" in German.
 * Treating it as a language-neutral fact left English on the other three pages.
 */
const education: Degree[] = [
  {
    id: "phd",
    period: "2026 -",
    current: true,
  },
  {
    id: "master",
    period: "2023 - 2026",
    thesis: "objectDetection",
  },
  {
    id: "bachelor",
    period: "2019 - 2023",
    thesis: "encryptix",
  },
];

/**
 * Projects in display order.
 *
 * `stack` is grouped by service rather than by category, because on a system
 * built out of four processes that is the more useful fact: it says which names
 * belong to the Python side and which to the .NET side, which is the whole
 * subject of this project. Names are typed against the mark registry, so every
 * one of them renders with an icon or fails `astro check`.
 *
 * The two models are deliberately absent from the stack. YOLOv8m and ML.NET are
 * what the project measures, not what it was built with, so they appear in the
 * results table and in the prose instead of as two more chips in a list.
 *
 * BounceReel is first because it is the one that is a product: people sign up,
 * pay for it and use it. Gym, the other product, follows it. Both repositories
 * are private, so each has a live address and no source.
 *
 * Filling in either URL in `links` is enough for the link to appear - the rows
 * drop the ones with no href. The thesis is four repositories and Easy Breathe
 * two, so their `links.source` stays empty and the `source` on each of their
 * stack groups stands in for it.
 */
const projects: Project[] = [
  {
    id: "bounceReel",
    slug: "bouncereel",
    year: "2026",
    hue: "cyan",
    product: true,
    flowShape: "pipeline",
    /*
     * One recording. The matchup, the game that is worked out and the file at
     * the end run on nothing but the project's own code, and what each of the
     * three things recorded together is made with is the browser's: the
     * canvas, Web Audio, and the voice model on ONNX Runtime.
     */
    flowTech: {
      entry: [],
      core: [],
      branches: [["Canvas"], ["Web Audio"], ["ONNX Runtime"]],
      exit: [],
    },
    tech: ["Cloudflare Workers", "D1", "Canvas", "Web Audio", "Paddle"],
    stack: [
      { id: "studio", items: ["Canvas", "Web Audio", "ONNX Runtime", "Vite"] },
      { id: "api", items: ["Cloudflare Workers", "D1", "R2", "Durable Objects"] },
      { id: "billing", items: ["Paddle", "Resend"] },
      { id: "publishing", items: ["YouTube", "Instagram", "TikTok"] },
    ],
    reels: [
      {
        slug: "ball-race",
        loop: "https://media.vukcvetkovic.com/bouncereel-ball-race-card.mp4",
        clip: "https://media.vukcvetkovic.com/bouncereel-ball-race-full.mp4",
        poster: ballRacePoster,
      },
      {
        slug: "arena-clash",
        loop: "https://media.vukcvetkovic.com/bouncereel-arena-clash-card.mp4",
        clip: "https://media.vukcvetkovic.com/bouncereel-arena-clash-full.mp4",
        poster: arenaClashPoster,
      },
      {
        slug: "goal-rush",
        loop: "https://media.vukcvetkovic.com/bouncereel-goal-rush-card.mp4",
        clip: "https://media.vukcvetkovic.com/bouncereel-goal-rush-full.mp4",
        poster: goalRushPoster,
      },
    ],
    /* The games, the shortest and the longest video a plan allows, and the
       frame rate every one is recorded at. */
    figures: ["3", "20-90 s", "60 fps"],
    /* The studio across its three games, from a screen recording at 2x. */
    demo: {
      src: "https://media.vukcvetkovic.com/bouncereel-studio.mp4",
      poster: bounceReelPoster,
      width: 1720,
      height: 994,
    },
    screens: [homeShot, gameShot, libraryShot, pricingShot],
    links: { live: "https://bouncereel.com" },
  },
  {
    id: "gym",
    slug: "gym",
    year: "2026",
    hue: "red",
    product: true,
    flowShape: "pipeline",
    /*
     * One set checked off. The tap runs on nothing, what it does at once is the
     * app's own React, and of the three things that follow only the saving has a
     * technology to name: the browser's database on the phone. The Worker and D1
     * are where it is sent afterwards.
     */
    flowTech: {
      entry: [],
      core: ["React"],
      branches: [[], ["IndexedDB"], []],
      exit: ["Cloudflare Workers", "D1"],
    },
    tech: ["React", "Cloudflare Workers", "D1", "IndexedDB", "Blender"],
    /* The figure is a program of its own: it runs on a computer and leaves the
       videos the app plays, so its names belong to no part of the running app. */
    stack: [
      { id: "app", items: ["React", "Tailwind CSS", "Vite"] },
      { id: "offline", items: ["Service Worker", "IndexedDB"] },
      { id: "api", items: ["Cloudflare Workers", "D1", "Durable Objects", "Resend"] },
      { id: "figure", items: ["Blender", "Python", "NumPy", "FFmpeg"] },
    ],
    /* The app on a phone, recorded with a made-up account. The figure is the one
       in front, because it is what no other workout log has. */
    reels: [
      {
        slug: "workout",
        loop: "https://media.vukcvetkovic.com/gym-workout-card.mp4",
        clip: "https://media.vukcvetkovic.com/gym-workout-full.mp4",
        poster: gymWorkoutPoster,
      },
      {
        slug: "exercise",
        loop: "https://media.vukcvetkovic.com/gym-exercise-card.mp4",
        clip: "https://media.vukcvetkovic.com/gym-exercise-full.mp4",
        poster: gymExercisePoster,
      },
      {
        slug: "progress",
        loop: "https://media.vukcvetkovic.com/gym-progress-card.mp4",
        clip: "https://media.vukcvetkovic.com/gym-progress-full.mp4",
        poster: gymProgressPoster,
      },
    ],
    /* The exercises and the muscle groups in the app's own list, and what a set
       that went to plan takes. The copy says 91 as well, in every dictionary. */
    figures: ["91", "16", "1"],
    /* The landing page and then the app, on a computer. The poster is the stats
       of a full week, drawn at 2400px rather than taken from the clip. */
    demo: {
      src: "https://media.vukcvetkovic.com/gym-app.mp4",
      poster: gymPoster,
      width: 1720,
      height: 992,
    },
    screens: [gymHomeShot, gymMovementShot, gymPlanShot, gymBodyShot],
    links: { live: "https://gym.vukcvetkovic.com" },
  },
  {
    id: "objectDetection",
    slug: "object-detection",
    year: "2026",
    hue: "cobalt",
    /* The one round trip: the front end asks, and the front end is answered. */
    flowShape: "roundTrip",
    /*
     * Each service shows its language and its framework, and the model it
     * serves is already its badge in the copy ("Ultralytics YOLOv8m", "ML.NET
     * model"). Ultralytics and ML.NET as marks as well would name the model
     * twice on one card, while Python beside C# is the comparison the thesis
     * is about.
     */
    flowTech: {
      entry: ["React"],
      core: ["NestJS"],
      branches: [
        ["Python", "FastAPI"],
        ["C#", "ASP.NET Core"],
      ],
      exit: [],
    },
    tech: [
      "React",
      "NestJS",
      "FastAPI",
      "Ultralytics",
      "ASP.NET Core",
      "ML.NET",
    ],
    /* One repository per service, each linked by name. The data is the
       Roboflow dataset, which has none. */
    stack: [
      { id: "frontend", items: ["React"], source: "https://github.com/Vuk3/master-frontend" },
      { id: "gateway", items: ["NestJS"], source: "https://github.com/Vuk3/master-gateway-api" },
      {
        id: "pythonService",
        items: [
          "Python",
          "FastAPI",
          "Ultralytics",
          "PyTorch",
          "OpenCV",
          "NumPy",
        ],
        source: "https://github.com/Vuk3/master-python-api",
      },
      {
        id: "dotnetService",
        items: ["ASP.NET Core", "C#", "ML.NET"],
        source: "https://github.com/Vuk3/master-dotnet-api",
      },
      { id: "data", items: ["Roboflow"] },
    ],
    results: {
      formats: ["count", "ratio", "ratio", "ratio", "ratio", "ratio"],
      rows: [
        { values: [8813, 0.738, 0.8, null, 0.79, 0.455] },
        { values: [17942, 0.894, 0.867, null, 0.916, 0.552] },
        { values: [8813, 0.669, 0.645, 0.657, 0.58, null] },
        { values: [17942, 0.862, 0.709, 0.778, 0.748, null] },
      ],
    },
    /* Reannotated, YOLOv8m against ML.NET: the results table's second and
       fourth rows. */
    outcome: { value: 0.916, from: 0.748, digits: 3 },
    /* The poster is the frame at 1:09, both results side by side, with the
       pointer taken out: the patch where it was is the same spot at 1:04,
       where the page had not moved. */
    demo: {
      src: "https://media.vukcvetkovic.com/object-detection-demo.mp4",
      poster: objectDetectionPoster,
      width: 2400,
      height: 1460,
    },
    links: {},
  },
  {
    id: "encryptix",
    slug: "encryptix",
    year: "2023",
    hue: "berry",
    flowShape: "pipeline",
    /*
     * The folder is read by the Windows Forms client, and the three ciphers run
     * in the WCF service: AES is the .NET library's own, RC6 and XXTEA are
     * written by hand in C#, which is exactly what each one's badge says. The
     * encrypted files at the end run on nothing.
     */
    flowTech: {
      entry: ["Windows Forms"],
      core: ["WCF", ".NET"],
      branches: [[".NET"], ["C#"], ["C#"]],
      exit: [],
    },
    tech: ["C#", ".NET", "WCF", "Windows Forms"],
    /*
     * Two processes, so two rows. The three ciphers are deliberately absent for
     * the same reason the two models are absent above: they are the subject of
     * the project rather than something it was built with, so they carry the
     * diagram and the prose instead of sitting in a list of chips.
     */
    stack: [
      { id: "client", items: ["Windows Forms", "C#"] },
      { id: "service", items: ["WCF", ".NET", "C#"] },
    ],
    results: {
      formats: ["count", "seconds", "seconds"],
      rows: [{ values: [150, 68.91, 70.13] }, { values: [150, 44.16, 40.39] }],
    },
    /* A 150-file pass, sequential against parallel. */
    outcome: { value: 44.16, from: 68.91, digits: 2, unit: " s" },
    links: { source: "https://github.com/Vuk3/Encryptix" },
  },
  {
    id: "networkTrafficAnalyzer",
    slug: "network-traffic-analyzer",
    year: "2024",
    hue: "amber",
    flowShape: "pipeline",
    /*
     * A capture file runs on nothing, and the three protocol families are
     * questions asked of each packet rather than services with a stack of
     * their own. The parsing is Pyshark over Wireshark's tshark, and the row
     * per packet is a Tkinter tree beside Matplotlib charts.
     */
    flowTech: {
      entry: [],
      core: ["Pyshark", "Wireshark"],
      branches: [[], [], []],
      exit: ["Tkinter", "Matplotlib"],
    },
    tech: ["Python", "Tkinter", "Pyshark", "Matplotlib"],
    /*
     * One process, so the groups name jobs rather than services: the window, the
     * reading of the capture, and the charts drawn from it.
     *
     * Wireshark is in the stack without being in `tech` above. Nothing imports
     * it, but Pyshark shells out to its tshark, so the analysis does not run
     * without it installed - which makes it a real dependency and a poor
     * summary chip.
     */
    stack: [
      { id: "interface", items: ["Python", "Tkinter"] },
      { id: "capture", items: ["Pyshark", "Wireshark"] },
      { id: "charts", items: ["Matplotlib"] },
    ],
    /*
     * No `results`: this one measures nothing. The paper is a survey of traffic
     * analysis with an application built to demonstrate it, not a comparison, so
     * the results section is simply absent from the page rather than padded with
     * a table that would have to invent its own subject.
     */
    links: { source: "https://github.com/Vuk3/Network-Traffic-Analyzer" },
  },
  {
    id: "easyBreathe",
    slug: "easy-breathe",
    year: "2024",
    hue: "green",
    flowShape: "pipeline",
    /*
     * The open-data endpoints are the agency's, not the app's, and the two
     * clocks are two schedules inside the same NestJS seeder rather than
     * services of their own. What they fill is MongoDB.
     */
    flowTech: {
      entry: [],
      core: ["NestJS"],
      branches: [[], []],
      exit: ["MongoDB"],
    },
    tech: ["React Native", "Expo", "NestJS", "MongoDB"],
    /* The app and the API are a repository each, linked by name. */
    stack: [
      { id: "mobile", items: ["React Native", "Expo"], source: "https://github.com/Vuk3/easy-breathe-fe" },
      { id: "api", items: ["NestJS", "MongoDB"], source: "https://github.com/Vuk3/easy-breathe-be" },
    ],
    links: {},
  },
];

/**
 * One browser game, at /games/<slug>/.
 *
 * A day rather than a year, unlike a project. A project is measured in months
 * and the year is the whole of the claim, while a game was written in an
 * afternoon and the day is the only honest unit for it.
 */
export interface Game {
  /**
   * Last path segment under /games/.
   *
   * ⚠️ **The title is not here, it is `games.items.<id>.name` in the
   * dictionaries.** It was here while 2048 was the only game, on the argument
   * that a title reads the same in four languages. Minesweeper is Minolovac in
   * Serbian and Démineur in French, so the argument was only ever true of that
   * one title. Writing "2048" out four times is what the rule costs, and it is
   * cheaper than a Serbian page with an English game on it.
   *
   * The slug stays a fact. It is a URL, it is the directory the route lives in,
   * and it is the same in every locale.
   */
  slug: string;

  /**
   * How finished the game is: `live` for one that is done, `beta` for one that
   * is still being worked on.
   *
   * A fact, not copy - whether Accretion is finished is the same in four
   * languages, and only the word for it is not (`games.status.<id>`).
   *
   * Required rather than optional with `live` as the default, because the
   * default would be the wrong way round: a game is at its least finished on
   * the day it is added, and an omitted line should not quietly claim
   * otherwise. It is also the one switch that matters - flipping it to `live`
   * turns the card's status pill from the accent to the quiet one and takes the
   * badge off the page, together.
   */
  status: GameStatus;

  /**
   * The day the game was written, `YYYY-MM-DD` and read as UTC.
   *
   * A fact: the day is the same in four languages and only the way it is
   * spelled out is not, so it is stored raw and `Intl.DateTimeFormat` writes it
   * per locale in GameStamp.astro. Three of the seven share a date because three
   * of them were written on one day.
   *
   * ⚠️ It is stamped on the game's own page and deliberately nowhere on the
   * index. Four dates down a grid of cards get read against each other, and the
   * oldest of them starts looking like the stale one - which is a claim about
   * the games nobody made. On the page of a game already opened, the same date
   * is what it is: a note saying when this was written.
   */
  date: string;
}

/**
 * The games, keyed by the id that joins each to `games.items` in the
 * dictionaries.
 *
 * A Record and not a list, unlike `projects`, because the two are reached
 * differently. Every project goes through one shared component, so the list is
 * iterated and an entry is never named. A game has its own implementation and
 * its own route pair, so its page names it - `site.games.twentyFortyEight` -
 * and a lookup by slug would only be a way of losing the type.
 *
 * The index iterates it, and declaration order is display order: string keys
 * enumerate in insertion order, so putting a new game first here puts it first
 * on the page.
 */
const games: Record<GameId, Game> = {
  twentyFortyEight: { slug: "2048", status: "live", date: "2026-09-11" },
  minesweeper: { slug: "minesweeper", status: "live", date: "2026-09-11" },
  memory: { slug: "memory", status: "live", date: "2026-09-23" },
  accretion: { slug: "accretion", status: "beta", date: "2026-09-11" },
  battleship: { slug: "battleship", status: "beta", date: "2026-09-17" },
  cube: { slug: "cube", status: "live", date: "2026-09-24" },
  fourInARow: { slug: "four-in-a-row", status: "live", date: "2026-09-24" },
};

export const site = {
  name: "Vuk Cvetković",
  domain: "vukcvetkovic.com",
  url: "https://vukcvetkovic.com",

  email: "vuk@vukcvetkovic.com",

  links: {
    linkedin: "https://www.linkedin.com/in/vuk3/",
    github: "https://github.com/Vuk3",
  },

  /** Open Graph image served from /public, 1200x630. */
  ogImage: "/og.png",

  skillGroups,
  experience,
  services,
  education,
  projects,
  games,
};

/** Autonyms — shown in their own language in every locale, so never translated. */
export const languageNames: Record<Lang, string> = {
  en: "English",
  sr: "Srpski",
  fr: "Français",
  de: "Deutsch",
};
