// All business details below are fictional. Mosswright Landscape Co. and the
// town of Wrenhollow do not exist. Phone numbers use the reserved 555-01xx range
// and email uses the reserved .example domain.

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://mosswright.example").replace(/\/$/, "");

export const business = {
  name: "Mosswright Landscape Co.",
  shortName: "Mosswright",
  tagline: "Garden design and landscaping in Wrenhollow",
  description:
    "Mosswright is a design-and-build landscaping crew in Wrenhollow. Every project starts with a scaled planting plan, so you can see what goes in the ground and what it costs before we dig.",
  phone: "(541) 555-0142",
  phoneHref: "tel:+15415550142",
  email: "hello@mosswright.example",
  street: "418 Tamarack Lane",
  town: "Wrenhollow",
  region: "OR",
  country: "US",
  founded: "2014",
  hours: [
    { days: "Monday to Friday", time: "7:30 am to 4:30 pm", schema: ["Mo", "Tu", "We", "Th", "Fr"], opens: "07:30", closes: "16:30" },
    { days: "Saturday", time: "Site walks by appointment", schema: null, opens: null, closes: null },
  ],
  serviceArea: ["Wrenhollow", "Gullhaven", "Sorrel Creek", "Foxglove Hill", "Ketch Harbor"],
} as const;

export const nav = [
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

export type ServiceSymbol = "plan" | "planting" | "stone" | "water" | "seasons";

export type Service = {
  slug: string;
  name: string;
  symbol: ServiceSymbol;
  summary: string;
  detail: string;
  fromPrice: number;
  unit?: string;
  timeline: string;
  includes: string[];
};

export const services: Service[] = [
  {
    slug: "garden-design",
    name: "Garden design",
    symbol: "plan",
    summary: "A scaled planting plan for your yard, drawn after a site walk.",
    detail:
      "We walk the site with you, measure it, and check how fast the soil drains. Two weeks later you get a 1:100 plan with every plant named and placed, plus an install budget broken out by area. Mark it up and we redraw it twice at no extra cost.",
    fromPrice: 450,
    timeline: "2 to 3 weeks from site walk to final plan",
    includes: [
      "90-minute site walk and drainage test",
      "Scaled plan with a plant schedule",
      "Install budget split by area",
      "Two rounds of changes",
    ],
  },
  {
    slug: "planting",
    name: "Planting and beds",
    symbol: "planting",
    summary: "Bed prep, compost and planting, from your plan or ours.",
    detail:
      "We cut the bed edges, sheet-mulch any lawn, work in compost and plant to the drawing. We lean on natives and tough perennials that cope with coastal wind and wet winters, bought from growers in the valley.",
    fromPrice: 1200,
    timeline: "1 to 3 days on site for a typical front yard",
    includes: [
      "Bed edging and sheet mulching",
      "Compost worked into the planting holes",
      "Plants sized and spaced to the plan",
      "One-season replacement warranty",
    ],
  },
  {
    slug: "paths-and-patios",
    name: "Paths, patios and walls",
    symbol: "stone",
    summary: "Flagstone, gravel and dry-stacked stone on a compacted base.",
    detail:
      "Most sunken pavers we get called to fix were laid on too little base. We dig out, compact crushed rock in layers, then set flagstone, gravel or pavers so the surface stays level through a wet winter. Dry-stacked walls go up to three feet; taller walls need an engineer's drawing, and we will tell you so.",
    fromPrice: 2800,
    timeline: "3 to 8 days on site",
    includes: [
      "Excavation and layered, compacted base",
      "Set flagstone, permeable gravel or pavers",
      "Dry-stacked walls up to 3 feet",
      "Edge restraints so paths hold their line",
    ],
  },
  {
    slug: "rain-gardens",
    name: "Rain gardens and drainage",
    symbol: "water",
    summary: "Send roof water into a planted basin instead of the street.",
    detail:
      "We test how fast your soil takes water, then size a shallow basin to your roof area. The downspout runs to the basin through a lined channel, and we plant it with sedges, rushes and shrubs that handle wet feet in winter and dry soil in August.",
    fromPrice: 1600,
    timeline: "2 to 4 days on site",
    includes: [
      "Soil infiltration test",
      "Basin sized to your roof area",
      "Downspout redirect and overflow route",
      "Wet-tolerant planting",
    ],
  },
  {
    slug: "seasonal-care",
    name: "Seasonal care",
    symbol: "seasons",
    summary: "Pruning, weeding and mulching, four or eight visits a year.",
    detail:
      "The same two-person crew comes each visit, so they learn your garden. We hand-weed instead of spraying, prune each plant in the right season, top up mulch in spring and leave a short note of what we did and what to watch.",
    fromPrice: 140,
    unit: "per visit",
    timeline: "Visits in March, May, August and November, or every six weeks",
    includes: [
      "Hand weeding, no blanket herbicide",
      "Pruning timed to each plant",
      "Spring mulch top-up",
      "A written note after every visit",
    ],
  },
];

export function formatPrice(n: number) {
  return "$" + n.toLocaleString("en-US");
}

export const steps = [
  {
    title: "Site walk",
    text: "We measure the yard, test how fast the soil drains and ask how you use the space. Free for projects in our service area.",
  },
  {
    title: "Plan and price",
    text: "You get a scaled drawing and a written price broken out by area. Cross things out and we redraw it.",
  },
  {
    title: "Build",
    text: "A crew of three or four works to the drawing and sweeps up every evening. Changes are priced in writing before we make them.",
  },
  {
    title: "First-season check",
    text: "We come back after the first winter, replace any plant that failed and adjust the irrigation.",
  },
];

// Placeholder quotes written for this demo site. They are not real reviews.
export const sampleTestimonials = [
  {
    quote:
      "The plan named every shrub and showed where it went. When the crew arrived, the yard came out the way the drawing showed it.",
    who: "Sample client",
    project: "Rain garden and front beds",
  },
  {
    quote:
      "They said our clay drained too slowly for a gravel patio and suggested set flagstone instead. Two winters on, nothing has moved.",
    who: "Sample client",
    project: "Flagstone patio",
  },
  {
    quote:
      "The front lawn is now sedges and kinnikinnick. We stopped mowing, and the downspout water soaks in on our own lot.",
    who: "Sample client",
    project: "Lawn replacement",
  },
];

export const team = [
  {
    name: "Ines Mosswright",
    role: "Owner and garden designer",
    bio: "Draws every plan by hand first, then on screen. Will ask where your dog runs before she picks a single plant.",
  },
  {
    name: "Theo Barra",
    role: "Stonework and paths",
    bio: "Sets flagstone and builds the dry-stacked walls. Measures base depth twice and keeps the receipts for the gravel.",
  },
  {
    name: "Priya Hale",
    role: "Planting and seasonal care lead",
    bio: "Runs the planting crews and the care visits. Keeps a notebook of what grew, what sulked and what the deer ate.",
  },
];

export type GalleryItem = {
  id: "rain-garden" | "terrace" | "meadow" | "shade" | "courtyard" | "kitchen";
  title: string;
  place: string;
  services: string[];
  caption: string;
  alt: string;
};

export const gallery: GalleryItem[] = [
  {
    id: "rain-garden",
    title: "Rain garden off a north downspout",
    place: "Wrenhollow",
    services: ["Rain gardens", "Planting"],
    caption: "Roof water runs down a stone-lined channel into a sedge basin beside the drive.",
    alt: "Plan-view illustration of a house corner with a downspout feeding a stone channel that runs into an oval rain garden planted with sedges and rushes.",
  },
  {
    id: "terrace",
    title: "Two-level terrace on a slope",
    place: "Gullhaven",
    services: ["Paths, patios and walls"],
    caption: "Two dry-stacked walls turn a slope nobody used into a lower patio and an upper bed.",
    alt: "Side-view illustration of a hillside cut into two levels by dry-stacked stone walls, with a flagstone patio below, shrubs above and a small tree at the top.",
  },
  {
    id: "meadow",
    title: "Front lawn to low meadow",
    place: "Sorrel Creek",
    services: ["Garden design", "Planting"],
    caption: "Sheet-mulched lawn replanted with bunchgrasses and kinnikinnick, crossed by a gravel path.",
    alt: "Plan-view illustration of a front yard filled with clumps of grasses and low groundcover, crossed diagonally by a gravel path from the sidewalk to the front door.",
  },
  {
    id: "shade",
    title: "Fern garden under old cedars",
    place: "Foxglove Hill",
    services: ["Garden design", "Seasonal care"],
    caption: "Sword ferns and salal fill the dry shade under three cedars, with stepping stones to a bench.",
    alt: "Plan-view illustration of three large tree canopies overlapping, with ferns underneath and a line of stepping stones leading to a bench.",
  },
  {
    id: "courtyard",
    title: "Courtyard patio with planters",
    place: "Ketch Harbor",
    services: ["Paths, patios and walls", "Planting"],
    caption: "A square paver court framed by four planters and a serviceberry in the corner.",
    alt: "Plan-view illustration of a square patio laid in a paver grid, with four rectangular planters along the edges, a small round table and a tree in one corner.",
  },
  {
    id: "kitchen",
    title: "Kitchen garden beds",
    place: "Wrenhollow",
    services: ["Garden design", "Planting"],
    caption: "Six cedar raised beds on a gravel grid, with a tool shed and rain barrel at the end.",
    alt: "Plan-view illustration of six rectangular raised beds arranged in two rows on gravel paths, with a small shed and a round rain barrel at one end.",
  },
];
