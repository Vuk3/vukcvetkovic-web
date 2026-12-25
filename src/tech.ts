/**
 * Marks for the stack, as data.
 *
 * Official paths come from simple-icons (CC0), imported rather than pasted: the
 * NestJS mark alone is 6KB of path data, and the package is a devDependency
 * that Vite tree-shakes at build, so only the marks used here ship. No
 * image files are involved, which is the point - a mark that takes
 * `currentColor` works in both themes and costs no extra request.
 *
 * The `stroked` entries have no free mark. Amazon and Microsoft had theirs
 * removed from simple-icons over trademark, SQL is a standard rather than a
 * product, and the rest never had one, so they use lucide outlines instead,
 * quoted here as path data so every icon renders through the same component.
 *
 * `TechName` is the union of the keys, and src/site.ts types its skill lists
 * against it, so listing a technology with no mark is a type error.
 */
import {
  siAstro,
  siBlender,
  siCloudflareworkers,
  siDocker,
  siDotnet,
  siExpo,
  siExpress,
  siFastapi,
  siFfmpeg,
  siHtml5,
  siInstagram,
  siMongodb,
  siNestjs,
  siNodedotjs,
  siNumpy,
  siOnnx,
  siOpencv,
  siPaddle,
  siPytorch,
  siPython,
  siReact,
  siResend,
  siRoboflow,
  siTailwindcss,
  siTiktok,
  siUltralytics,
  siVite,
  siWireshark,
  siYoutube,
} from 'simple-icons';

interface TechIcon {
  /** Path data on a 24x24 box, the box both icon sets draw on. */
  path: string;
  /** An outline rather than a filled mark, so it needs stroke attributes. */
  stroked?: boolean;
  /**
   * Brand colour for light mode. Left off where there is no brand, and the icon
   * then inherits the text colour.
   */
  hex?: string;
  /**
   * Light-mode colours that fail on a dark ground, and the reverse. Express is
   * near-black, .NET is a dark violet, and React publishes #087EA4 for light
   * grounds and #61DAFB for dark, which is the pair used here.
   */
  darkHex?: string;
}

/* lucide outlines, from node_modules/@lucide/astro/src/icons. The ellipse and
 * line elements are written as path data so the shape of an entry stays one
 * string: database.ts, cloud.ts, hash.ts and brain.ts respectively. */
const lucideDatabase = 'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5V19A9 3 0 0 0 21 19V5M3 12A9 3 0 0 0 21 12';
const lucideCloud = 'M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z';
const lucideHash = 'M4 9h16M4 15h16M10 3 8 21M16 3 14 21';
const lucideBrain =
  'M12 18V5M15 13a4.17 4.17 0 0 1-3-4 4.17 4.17 0 0 1-3 4M17.598 6.5A3 3 0 1 0 12 5a3 3 0 1 0-5.598 1.5M17.997 5.125a4 4 0 0 1 2.526 5.77M18 18a4 4 0 0 0 2-7.464M19.967 17.483A4 4 0 1 1 12 18a4 4 0 1 1-7.967-.517M6 18a4 4 0 0 1-2-7.464M6.003 5.125a4 4 0 0 0-2.526 5.77';
/* app-window.ts and server.ts. Their `rect` elements are written out as path
 * data with the same 2px corner radius, for the same reason as above. */
const lucideAppWindow =
  'M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM10 4v4M2 8h20M6 4v4';
const lucideServer =
  'M4 2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zM4 14h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 1 2-2zM6 6h.01M6 18h.01';
/* square-mouse-pointer.ts, activity.ts and chart-pie.ts, unaltered - a window
 * with a cursor in it, a traffic trace, and a pie with a slice out. */
const lucideSquareMousePointer =
  'M12.034 12.681a.498.498 0 0 1 .647-.647l9 3.5a.5.5 0 0 1-.033.943l-3.444 1.068a1 1 0 0 0-.66.66l-1.067 3.443a.5.5 0 0 1-.943.033zM21 11V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h6';
const lucideActivity =
  'M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2';
const lucideChartPie =
  'M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1zM21.21 15.89A10 10 0 1 1 8 2.83';
/* audio-lines.ts, database-zap.ts, hard-drive.ts and boxes.ts, the ellipse
 * of the database written as path data as above. */
const lucideAudioLines = 'M2 10v3M6 6v11M10 3v18M14 8v7M18 5v13M22 10v3';
const lucideDatabaseZap =
  'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 5V19A9 3 0 0 0 15 21.84M21 5V8M21 12L18 17H22L19 22M3 12A9 3 0 0 0 14.59 14.87';
const lucideHardDrive =
  'M10 16h.01M2.212 11.577a2 2 0 0 0-.212.896V18a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5.527a2 2 0 0 0-.212-.896L18.55 5.11A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11zM21.946 12.013H2.054M6 16h.01';
const lucideBoxes =
  'M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42ZM7 16.5l-4.74-2.85M7 16.5l5-3M7 16.5v5.17M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3ZM17 16.5l-5-3M17 16.5l4.74-2.85M17 16.5v5.17M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8ZM12 8 7.26 5.15M12 8l4.74-2.85M12 13.5V8';
/* database-backup.ts and cloud-off.ts, the ellipse written as path data as
 * above: a database that is sent on later, and a cloud that is not needed. */
const lucideDatabaseBackup =
  'M3 5a9 3 0 1 0 18 0a9 3 0 1 0-18 0M3 12a9 3 0 0 0 5 2.69M21 9.3V5M3 5v14a9 3 0 0 0 6.47 2.88M12 12v4h4M13 20a5 5 0 0 0 9-3 4.5 4.5 0 0 0-4.5-4.5c-1.33 0-2.54.54-3.41 1.41L12 16';
const lucideCloudOff =
  'M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78M2 2l20 20';

export const techIcons = {
  NestJS: { path: siNestjs.path, hex: `#${siNestjs.hex}` },
  'Node.js': { path: siNodedotjs.path, hex: `#${siNodedotjs.hex}` },
  Express: { path: siExpress.path, hex: `#${siExpress.hex}`, darkHex: '#e8e8e8' },
  '.NET': { path: siDotnet.path, hex: `#${siDotnet.hex}`, darkHex: '#8a6cf1' },
  'C#': { path: lucideHash, stroked: true, hex: '#512bd4', darkHex: '#8a6cf1' },
  React: { path: siReact.path, hex: '#087ea4', darkHex: `#${siReact.hex}` },
  Astro: { path: siAstro.path, hex: `#${siAstro.hex}`, darkHex: '#d08bf5' },
  SQL: { path: lucideDatabase, stroked: true },
  MongoDB: { path: siMongodb.path, hex: `#${siMongodb.hex}`, darkHex: '#5cc063' },
  AWS: { path: lucideCloud, stroked: true, hex: '#e07c00', darkHex: '#ff9900' },
  Docker: { path: siDocker.path, hex: `#${siDocker.hex}` },

  /*
   * The project stacks. Python aside, nothing here is a listed skill - these are
   * the names a single project was built on, and they render on that project's
   * page and in the tag row that summarises it, which is why they sit in the
   * same registry without all being in site.skillGroups.
   *
   * Four of the brand colours are too dark to carry on the dark ground and get a
   * lighter pair: Ultralytics is near-navy, NumPy near-black, and OpenCV and
   * Python are both deep enough to close up. ML.NET is the fourth Microsoft mark
   * with no free logo, so it takes a lucide outline in the .NET violet, which
   * puts it in the same family as .NET and C# without repeating their glyph.
   */
  Python: { path: siPython.path, hex: `#${siPython.hex}`, darkHex: '#6ba8d8' },
  FastAPI: { path: siFastapi.path, hex: `#${siFastapi.hex}`, darkHex: '#2ec4b6' },
  Ultralytics: { path: siUltralytics.path, hex: `#${siUltralytics.hex}`, darkHex: '#8b9df2' },
  PyTorch: { path: siPytorch.path, hex: `#${siPytorch.hex}` },
  OpenCV: { path: siOpencv.path, hex: `#${siOpencv.hex}`, darkHex: '#9182f7' },
  NumPy: { path: siNumpy.path, hex: `#${siNumpy.hex}`, darkHex: '#4dabcf' },
  Roboflow: { path: siRoboflow.path, hex: `#${siRoboflow.hex}`, darkHex: '#a97ef0' },
  'ASP.NET Core': { path: siDotnet.path, hex: `#${siDotnet.hex}`, darkHex: '#8a6cf1' },
  'ML.NET': { path: lucideBrain, stroked: true, hex: '#512bd4', darkHex: '#8a6cf1' },

  /*
   * Two more Microsoft names with no free mark, so two more lucide outlines in
   * the .NET violet - the same family as .NET, C# and ML.NET, and each with a
   * glyph none of the others use. A window with a title bar for the desktop
   * client, stacked racks for the service it calls.
   */
  WCF: { path: lucideServer, stroked: true, hex: '#512bd4', darkHex: '#8a6cf1' },
  'Windows Forms': { path: lucideAppWindow, stroked: true, hex: '#512bd4', darkHex: '#8a6cf1' },

  /*
   * The Python analysis tools. Wireshark publishes a mark and a colour and gets
   * both, lightened for the dark ground the way Python's own blue is.
   *
   * The other three take lucide outlines and, unlike the Microsoft group above,
   * no colour at all - so they sit at the text tone, which is what an entry with
   * no `hex` does. That is not an omission: Tkinter and Pyshark have no brand to
   * borrow, and inventing one for them would be the only invented colour in this
   * file. Matplotlib does have a house blue, but not one published anywhere this
   * file can cite, and a guessed hex is worse than none.
   */
  Wireshark: { path: siWireshark.path, hex: `#${siWireshark.hex}`, darkHex: '#5aaed6' },
  Tkinter: { path: lucideSquareMousePointer, stroked: true },
  Pyshark: { path: lucideActivity, stroked: true },
  Matplotlib: { path: lucideChartPie, stroked: true },

  /*
   * The mobile side. React Native borrows React's own atom, the way ASP.NET
   * Core borrows the .NET mark: there is no separate published logo, and the
   * name beside it is what distinguishes the two. Expo's mark is near-black at
   * #1C2024, so on the dark ground it takes the near-white the page already
   * uses for Express.
   */
  'React Native': { path: siReact.path, hex: '#087ea4', darkHex: `#${siReact.hex}` },
  Expo: { path: siExpo.path, hex: `#${siExpo.hex}`, darkHex: '#e8e8e8' },

  /*
   * BounceReel's. Canvas borrows the HTML5 mark, the standard it is an element
   * of, the way ASP.NET Core borrows .NET's. D1, R2 and Durable Objects are
   * Cloudflare's with no mark of their own, so they take outlines in the
   * Workers' orange, one family the way the Microsoft ones are. Web Audio is
   * a browser API with no brand, so it sits at the text tone.
   *
   * Paddle's yellow is 1.4:1 on white, so on paper it is taken down to a dark
   * gold and keeps the brand's own on the dark ground. Vite's violet, YouTube's
   * red and Instagram's pink hold on both. Resend and TikTok are plain black
   * and take the near-white Express does.
   */
  Vite: { path: siVite.path, hex: `#${siVite.hex}` },
  Canvas: { path: siHtml5.path, hex: `#${siHtml5.hex}` },
  'Web Audio': { path: lucideAudioLines, stroked: true },
  'ONNX Runtime': { path: siOnnx.path, hex: `#${siOnnx.hex}`, darkHex: '#6aa5ff' },
  'Cloudflare Workers': { path: siCloudflareworkers.path, hex: `#${siCloudflareworkers.hex}` },
  D1: { path: lucideDatabaseZap, stroked: true, hex: `#${siCloudflareworkers.hex}` },
  R2: { path: lucideHardDrive, stroked: true, hex: `#${siCloudflareworkers.hex}` },
  'Durable Objects': { path: lucideBoxes, stroked: true, hex: `#${siCloudflareworkers.hex}` },
  Paddle: { path: siPaddle.path, hex: '#9a7b00', darkHex: `#${siPaddle.hex}` },
  Resend: { path: siResend.path, hex: `#${siResend.hex}`, darkHex: '#e8e8e8' },
  YouTube: { path: siYoutube.path, hex: `#${siYoutube.hex}` },
  Instagram: { path: siInstagram.path, hex: `#${siInstagram.hex}` },
  TikTok: { path: siTiktok.path, hex: `#${siTiktok.hex}`, darkHex: '#e8e8e8' },

  /*
   * Gym's. IndexedDB and Service Worker are browser APIs with no brand, so like
   * Web Audio they take outlines at the text tone. FFmpeg's green is too deep
   * for the dark ground and is lightened there. Blender's orange and Tailwind's
   * cyan hold on both.
   */
  'Tailwind CSS': { path: siTailwindcss.path, hex: `#${siTailwindcss.hex}` },
  'Service Worker': { path: lucideCloudOff, stroked: true },
  IndexedDB: { path: lucideDatabaseBackup, stroked: true },
  Blender: { path: siBlender.path, hex: `#${siBlender.hex}` },
  FFmpeg: { path: siFfmpeg.path, hex: `#${siFfmpeg.hex}`, darkHex: '#5cc063' },
} satisfies Record<string, TechIcon>;

export type TechName = keyof typeof techIcons;

/**
 * `satisfies` keeps the keys as a literal union, which is what makes TechName
 * exact, but it also keeps each value's own narrow type, so indexing the object
 * directly gives a union that has no `hex` on the three uncoloured entries.
 * Widening to TechIcon here means callers read one shape.
 */
export function getTechIcon(name: TechName): TechIcon {
  return techIcons[name];
}

/**
 * The mark's colour as a `--brand` declaration, or nothing for an entry with no
 * brand.
 *
 * `light-dark()` reads the `color-scheme` of wherever the element lands, which
 * `.dark`, `.panel` and `.tile-cobalt` all set - so one declaration picks the
 * dark-ground colour on a dark page and inside an ink or cobalt tile alike.
 * Where it is unsupported the property is invalid at computed-value time and
 * the mark inherits the text colour, which is the right fallback.
 *
 * Exported because the element that needs it is not always the icon: a mark
 * tile or a chip carries it on itself so its hover can take the brand's colour.
 */
export function brandStyle(name: TechName): string | undefined {
  const icon = getTechIcon(name);
  return icon.hex ? `--brand: light-dark(${icon.hex}, ${icon.darkHex ?? icon.hex})` : undefined;
}
