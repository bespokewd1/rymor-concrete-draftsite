import stamped800 from "@/assets/stamped-decorative-800.webp.asset.json";
import stamped1600 from "@/assets/stamped-decorative-1600.webp.asset.json";
import stampedShare from "@/assets/stamped-decorative-share.jpg.asset.json";
import sidewalk800 from "@/assets/sidewalk-extension-800.webp.asset.json";
import sidewalk1600 from "@/assets/sidewalk-extension-1600.webp.asset.json";
import sidewalkShare from "@/assets/sidewalk-extension-share.jpg.asset.json";
import hotTub800 from "@/assets/hot-tub-pad-800.webp.asset.json";
import hotTub1600 from "@/assets/hot-tub-pad-1600.webp.asset.json";
import hotTubShare from "@/assets/hot-tub-pad-share.jpg.asset.json";
import commercial800 from "@/assets/commercial-sidewalk-800.webp.asset.json";
import commercial1600 from "@/assets/commercial-sidewalk-1600.webp.asset.json";
import commercialShare from "@/assets/commercial-sidewalk-share.jpg.asset.json";
import patio800 from "@/assets/patio-pad-800.webp.asset.json";
import patio1600 from "@/assets/patio-pad-1600.webp.asset.json";
import patioShare from "@/assets/patio-pad-share.jpg.asset.json";

export const business = {
  name: "Rymor Concrete Co.",
  phoneDisplay: "780-263-4949",
  phoneHref: "tel:+17802634949",
  email: "morgan@rymor.ca",
  alternateEmail: "info@rymor.ca",
  facebook: "https://www.facebook.com/profile.php?id=61559439603276",
};

export type SiteImage = {
  small: string;
  large: string;
  largeWidth: number;
  width: number;
  height: number;
  share: string;
  alt: string;
};

export const images = {
  stamped: {
    small: stamped800.url,
    large: stamped1600.url,
    largeWidth: 1600,
    width: 1600,
    height: 1198,
    share: stampedShare.url,
    alt: "Stamped decorative concrete patio with curved edges and concrete steps",
  },
  sidewalk: {
    small: sidewalk800.url,
    large: sidewalk1600.url,
    largeWidth: 1106,
    width: 1106,
    height: 1475,
    share: sidewalkShare.url,
    alt: "New residential concrete sidewalk extension beside a home",
  },
  hotTub: {
    small: hotTub800.url,
    large: hotTub1600.url,
    largeWidth: 1600,
    width: 1600,
    height: 1374,
    share: hotTubShare.url,
    alt: "Freshly finished broom-textured concrete hot tub pad in a backyard",
  },
  commercial: {
    small: commercial800.url,
    large: commercial1600.url,
    largeWidth: 960,
    width: 960,
    height: 1280,
    share: commercialShare.url,
    alt: "Commercial concrete sidewalk with a prepared basework area beyond it",
  },
  patio: {
    small: patio800.url,
    large: patio1600.url,
    largeWidth: 1080,
    width: 1080,
    height: 810,
    share: patioShare.url,
    alt: "Exposed aggregate concrete patio pad surrounding an outdoor seating area",
  },
} satisfies Record<string, SiteImage>;

export const serviceAreas = [
  "Edmonton",
  "St. Albert",
  "Stony Plain",
  "Sherwood Park",
  "Spruce Grove",
  "Leduc",
];

export const serviceSections = [
  { id: "driveways-garages-steps", title: "Driveways, Garages & Steps", searchLabel: "Concrete Driveways, Garage Pads & Steps Edmonton" },
  { id: "sidewalks-curbs-ramps", title: "Sidewalks, Curbs & Ramps", searchLabel: "Concrete Sidewalks, Curbs & Ramps Edmonton" },
  { id: "commercial-concrete-slabs", title: "Commercial Concrete Slabs", searchLabel: "Commercial Concrete Slabs Edmonton" },
  { id: "concrete-removal", title: "Concrete Removal", searchLabel: "Concrete Removal Edmonton" },
  { id: "basework", title: "Basework", searchLabel: "Concrete Basework Edmonton" },
] as const;

export type ServiceSectionId = (typeof serviceSections)[number]["id"];

export const projectCategories = [
  "All Projects",
  "Residential",
  "Commercial",
  "Driveways",
  "Concrete Slabs",
  "Modular Schools",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];
export type FilterableProjectCategory = Exclude<
  ProjectCategory,
  "All Projects" | "Driveways" | "Modular Schools"
>;

export type Project = {
  title: string;
  category: FilterableProjectCategory;
  image: SiteImage;
};

export const projects: Project[] = [
  {
    title: "Stamped & Decorative Concrete",
    category: "Residential",
    image: images.stamped,
  },
  {
    title: "Sidewalk Extension",
    category: "Residential",
    image: images.sidewalk,
  },
  {
    title: "Hot Tub Pad",
    category: "Concrete Slabs",
    image: images.hotTub,
  },
  {
    title: "Commercial Sidewalk",
    category: "Commercial",
    image: images.commercial,
  },
  {
    title: "Exposed Aggregate Patio Pad",
    category: "Residential",
    image: images.patio,
  },
];

export const reviews = [
  {
    name: "Leanne Malissa",
    text: "Very happy to have hired this company- not only were they knowledgeable, organized and friendly, but their attention to detail, recommendations, problem-solving, and hard work is top notch! Our finished driveway (from busting out our old one) is now done right and looks amazing. Our neighbours all commented on how fast, clean and efficient the crew were. Thank you, Rymor Concrete Co for an excellent job well done.",
  },
  {
    name: "Lee-Anne LaBerge Davidson",
    text: "We had Ryan and Morgan and their crew come out and do a cement pad for us. They did a fantastic job! Very quick, professional and friendly! I would recommend them for any cement job you need.",
  },
];

// Footer credit; the name becomes a link once `url` is filled in.
export const agency: { name: string; url: string } = {
  name: "Bespoke Web Design",
  url: "https://bespokewebdesign.ca",
};
