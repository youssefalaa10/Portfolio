/**
 * Project index.
 *
 * Structural facts only — slug, images, category and the technologies each was
 * actually built with. Titles, summaries, overviews, features and capabilities
 * are translatable and live under `messages.work.projects`, keyed by the same
 * slug, so adding a project means one entry here plus its copy and never a
 * change to markup.
 *
 * `links` is deliberately optional and only set where real store or live URLs
 * are confirmed — a missing entry is hidden rather than guessed. Add a real
 * URL here and the card, spotlight, and detail page pick it up automatically.
 */

export type ProjectSlug =
  | "swapop"
  | "bablabab"
  | "bella"
  | "kidzoo"
  | "montazah"
  | "services27"
  | "hessah"
  | "hola"
  | "ogg"
  | "purefit"
  | "teacherProgress"
  | "toxelpay"
  | "trucker"
  | "qutof"
  | "talabak"
  | "bakery"
  | "gatesOfEgypt"
  | "rawaed"
  | "sala"
  | "instapost";

export type ProjectCategory = "mobile" | "web";

export type ProjectLinks = {
  readonly appStore?: string;
  readonly googlePlay?: string;
  readonly website?: string;
};

export type Project = {
  readonly slug: ProjectSlug;
  /** Cover image, relative to `public/`. Rendered with `fill` into a fixed ratio. */
  readonly cover: string;
  /** Additional case-study screenshots, in display order. Cover is not repeated here. */
  readonly gallery: readonly string[];
  /** Proper nouns — identical in every locale, so not translated. */
  readonly tags: readonly string[];
  readonly category: ProjectCategory;
  /** Live app store and/or website URLs. Only populated links are displayed. */
  readonly links?: ProjectLinks;
};

const p = (slug: string) => `/images/projects/${slug}` as const;

export const PROJECTS: readonly Project[] = [
  {
    slug: "swapop",
    cover: p("swapop/swapop1.avif"),
    gallery: [p("swapop/swapop2.avif"), p("swapop/swapop3.avif")],
    tags: ["Flutter", "AI"],
    category: "mobile",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=swapop.app",
    },
  },
  {
    slug: "bablabab",
    cover: p("bablabab-mockup/bablabab_1.avif"),
    gallery: [
      p("bablabab-mockup/bablabab_2.avif"),
      p("bablabab-mockup/bablabab_3.avif"),
      p("bablabab-mockup/bablabab_4.avif"),
      p("bablabab-mockup/bablabab_5.avif"),
    ],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
  },
  {
    slug: "bella",
    cover: p("bella-mockup/bella.avif"),
    gallery: [
      p("bella-mockup/bella_app5.avif"),
      p("bella-mockup/bella2.avif"),
      p("bella-mockup/bella3.avif"),
      p("bella-mockup/bella4.avif"),
      p("bella-mockup/bella6.avif"),
      p("bella-mockup/bella7.avif"),
      p("bella-mockup/bellastore2.avif"),
    ],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
  },
  {
    slug: "kidzoo",
    cover: p("kidzoo-mockup/kidzoo1.avif"),
    gallery: [
      p("kidzoo-mockup/kidzoo2.avif"),
      p("kidzoo-mockup/kidzo3.avif"),
      p("kidzoo-mockup/kidzo4.avif"),
      p("kidzoo-mockup/kidzo5.avif"),
    ],
    tags: ["Flutter", "Flutter Flame"],
    category: "mobile",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=dev.annotex.kidzo",
      appStore:
        "https://apps.apple.com/us/app/kidzo-kids-learning-games/id6827335821?l=ar",
    },
  },
  {
    slug: "montazah",
    cover: p("montazah-mockup/montazah.avif"),
    gallery: [
      p("montazah-mockup/montazah_1.avif"),
      p("montazah-mockup/montazah_2.avif"),
      p("montazah-mockup/montazah_3.avif"),
      p("montazah-mockup/montazah_4.avif"),
    ],
    tags: ["Flutter"],
    category: "mobile",
  },
  {
    slug: "services27",
    cover: p("27Services/27Services_1.avif"),
    gallery: [p("27Services/27Services_2.avif"), p("27Services/27Services_3.avif")],
    tags: ["Flutter", "Firebase", "Google Maps"],
    category: "mobile",
    links: {
      appStore: "https://apps.apple.com/ae/app/27-services/id6755091478?l=ar",
      googlePlay: "https://play.google.com/store/apps/details?id=dev.annotex.services27",
    },
  },
  {
    slug: "hessah",
    cover: p("hessah/hessah_1.avif"),
    gallery: [p("hessah/hessah_2.avif"), p("hessah/hessah_3.avif")],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
  },
  {
    slug: "hola",
    cover: p("hola/hola.avif"),
    gallery: [p("hola/hola1.avif"), p("hola/hola3.avif"), p("hola/hola4.avif"), p("hola/hola5.avif")],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
  },
  {
    slug: "ogg",
    cover: p("ogg/ogg_1.avif"),
    gallery: [p("ogg/ogg_2.avif")],
    tags: ["Next.js"],
    category: "web",
    links: {
      website: "https://oogtech.com.sa/",
    },
  },
  {
    slug: "purefit",
    cover: p("purefit/purefit.avif"),
    gallery: [
      p("purefit/purefit2.avif"),
      p("purefit/purefit3.avif"),
      p("purefit/purefit4.avif"),
      p("purefit/purefit-ai.avif"),
    ],
    tags: ["Flutter", "Gemini AI", "Sqflite"],
    category: "mobile",
  },
  {
    slug: "teacherProgress",
    cover: p("teacher_progress/teacher_progress.avif"),
    gallery: [p("teacher_progress/teacher_progress_2.avif")],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
    links: {
      appStore:
        "https://apps.apple.com/eg/app/%D8%A7%D9%84%D8%A3%D8%AF%D8%A7%D8%A1-%D8%A7%D9%84%D9%88%D8%B8%D9%8A%D9%81%D9%8A/id6756092807",
      googlePlay: "https://play.google.com/store/apps/details?id=dev.annotex.job",
    },
  },
  {
    slug: "toxelpay",
    cover: p("toxelpay/toxelpay_1.avif"),
    gallery: [p("toxelpay/toxelpay_2.avif"), p("toxelpay/toxelpay_3.avif")],
    tags: ["Flutter"],
    category: "mobile",
  },
  {
    slug: "trucker",
    cover: p("trucker/Trucker.avif"),
    gallery: [p("trucker/trucker2.avif"), p("trucker/trucker3.avif"), p("trucker/trucker4.avif")],
    tags: ["Flutter", "WebSockets", "Google Maps"],
    category: "mobile",
  },
  {
    slug: "qutof",
    cover: p("qutof.avif"),
    gallery: [],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
    links: {
      googlePlay: "https://play.google.com/store/apps/details?id=dev.annotex.qutof",
    },
  },
  {
    slug: "talabak",
    cover: p("talabak_man_bara.avif"),
    gallery: [],
    tags: ["Flutter", "Firebase"],
    category: "mobile",
  },
  {
    slug: "bakery",
    cover: p("websites/bakery2.avif"),
    gallery: [],
    tags: ["React", "Node.js"],
    category: "web",
    links: {
      website: "https://sass-template-nine.vercel.app/",
    },
  },
  {
    slug: "gatesOfEgypt",
    cover: p("websites/gates-of-egypt_1.avif"),
    gallery: [p("websites/gates-of-egypt_2.avif")],
    tags: ["React"],
    category: "web",
    links: {
      website: "https://gates-of-egypt.vercel.app/",
    },
  },
  {
    slug: "rawaed",
    cover: p("websites/rawad_1.avif"),
    gallery: [],
    tags: ["React"],
    category: "web",
    links: {
      website: "https://rawaed-business-solutions.vercel.app/",
    },
  },
  {
    slug: "sala",
    cover: p("websites/sala.avif"),
    gallery: [],
    tags: ["React"],
    category: "web",
  },
  {
    slug: "instapost",
    cover: p("websites/instapost2.avif"),
    gallery: [],
    tags: ["React"],
    category: "web",
  },
];
