export type Pack = {
  /** weight of the pack in kilograms */
  kg: number;
  /** total price of the pack in rupees */
  price: number;
  label: string;
};

export type Product = {
  slug: string;
  name: string;
  category: "apple" | "fruit" | "nut";
  tagline: string;
  description: string;
  taste: string;
  colour: string;
  season: string;
  grade: string;
  pricePerKg: number;
  image: string;
  packs: Pack[];
  featured?: boolean;
  soldOut?: boolean;
  /** derived at read time — never hand-written */
  availability?: Availability;
};

export type AvailabilityState = "picking" | "pre-order" | "cold-store" | "sold-out";

export type Availability = {
  state: AvailabilityState;
  label: string;
  note: string;
  /** boxes the farm still has room for in this window */
  boxesLeft: number;
  /** rough dispatch promise shown on the product card */
  dispatch: string;
};

/** Build 5 / 10 / 20 kg packs from a per-kg rate, with a small bulk discount. */
function packs(rate: number): Pack[] {
  const round = (n: number) => Math.round(n / 10) * 10;
  return [
    { kg: 5, price: round(rate * 5), label: "5 kg home box" },
    { kg: 10, price: round(rate * 10 * 0.95), label: "10 kg family box" },
    { kg: 20, price: round(rate * 20 * 0.9), label: "20 kg orchard crate" },
  ];
}

function make(p: Omit<Product, "packs"> & { packs?: Pack[] }): Product {
  return { ...p, packs: p.packs ?? packs(p.pricePerKg) };
}

export const APPLES: Product[] = [
  make({
    slug: "royal-delicious",
    name: "Royal Delicious",
    category: "apple",
    tagline: "The apple Himachal is known for",
    description:
      "Our largest planting and the variety most families ask for by name. Grown on the upper blocks of the orchard where the nights stay cold, which is what gives Royal Delicious its deep stripe and long keeping quality.",
    taste: "Sweet, mellow, low acid, soft crunch",
    colour: "Striped crimson over greenish gold",
    season: "Mid September – mid October",
    grade: "Extra Fancy · 70–85 mm",
    pricePerKg: 220,
    image: "/images/varieties/royal-delicious.jpg",
    featured: true,
  }),
  make({
    slug: "red-delicious",
    name: "Red Delicious",
    category: "apple",
    tagline: "Classic tall-shouldered red",
    description:
      "The original standard of the Jubbal belt. Tall, five-crowned fruit with a thick skin that travels well — this is the apple that built the mandi trade here.",
    taste: "Sweet and aromatic, tender flesh",
    colour: "Solid deep red",
    season: "Mid September – October",
    grade: "Extra Fancy · 70–85 mm",
    pricePerKg: 210,
    image: "/images/varieties/red-delicious.jpg",
  }),
  make({
    slug: "rich-a-red",
    name: "Rich-A-Red",
    category: "apple",
    tagline: "Early colouring Delicious strain",
    description:
      "A Delicious selection that colours a full three weeks earlier than the standard strain. Picked at the front of the season when the demand is highest and the fruit is at its firmest.",
    taste: "Crisp, honeyed, clean finish",
    colour: "Uniform bright red",
    season: "Early September",
    grade: "Extra Fancy · 70–80 mm",
    pricePerKg: 240,
    image: "/images/varieties/rich-a-red.jpg",
  }),
  make({
    slug: "red-chief",
    name: "Red Chief",
    category: "apple",
    tagline: "Spur type, heavy colour",
    description:
      "A compact spur-type tree that carries dense, evenly coloured fruit. One of the best-looking apples we pack — it goes straight into gift boxes most seasons.",
    taste: "Very sweet, juicy, crisp bite",
    colour: "Glossy dark red",
    season: "Late September – October",
    grade: "Extra Fancy · 75–90 mm",
    pricePerKg: 260,
    image: "/images/varieties/red-chief.jpg",
    featured: true,
  }),
  make({
    slug: "super-chief",
    name: "Super Chief",
    category: "apple",
    tagline: "Our premium gift-box apple",
    description:
      "Sandidge strain, planted on the 8,400 ft block. Large, heavy fruit with a deep colour that develops early. Limited quantity every year — usually booked before the harvest ends.",
    taste: "Rich, sweet, firm and juicy",
    colour: "Full dark crimson",
    season: "Late September – mid October",
    grade: "Extra Fancy · 80–95 mm",
    pricePerKg: 280,
    image: "/images/varieties/super-chief.jpg",
    featured: true,
  }),
  make({
    slug: "scarlet-spur",
    name: "Scarlet Spur II",
    category: "apple",
    tagline: "Deep red, thick skinned, long keeping",
    description:
      "Scarlet Spur holds its shine for weeks in cold storage, which makes it our pick for the later dispatches in November and December.",
    taste: "Sweet with a light tang, dense flesh",
    colour: "Deep scarlet, waxy bloom",
    season: "October",
    grade: "Extra Fancy · 75–90 mm",
    pricePerKg: 270,
    image: "/images/varieties/scarlet-spur.jpg",
  }),
  make({
    slug: "oregon-spur",
    name: "Oregon Spur II",
    category: "apple",
    tagline: "Reliable, well coloured, great keeper",
    description:
      "An old friend in this valley. Oregon Spur colours well even in a cloudy year, and the fruit stays firm right through the winter.",
    taste: "Balanced sweet, medium crunch",
    colour: "Bright red with light striping",
    season: "Late September – October",
    grade: "Fancy / Extra Fancy · 70–85 mm",
    pricePerKg: 230,
    image: "/images/varieties/oregon-spur.jpg",
  }),
  make({
    slug: "jeromine",
    name: "Jeromine",
    category: "apple",
    tagline: "Newer high-colour Delicious",
    description:
      "One of the newer clones we top-worked on the middle block. Jeromine colours almost black-red at our altitude and holds its crunch far longer than the older strains.",
    taste: "Sweet, aromatic, very crisp",
    colour: "Near-black crimson",
    season: "Late September – October",
    grade: "Extra Fancy · 75–90 mm",
    pricePerKg: 290,
    image: "/images/varieties/jeromine.jpg",
  }),
  make({
    slug: "dark-baron-gala",
    name: "Dark Baron Gala",
    category: "apple",
    tagline: "Dense colour, early picking",
    description:
      "A Gala mutant with unusually dark colour for an early apple. Small to medium fruit, extremely crisp — the children's favourite in every box we send.",
    taste: "Very crisp, sweet, pear-like aroma",
    colour: "Dark red blush over gold",
    season: "August – early September",
    grade: "Extra Fancy · 65–80 mm",
    pricePerKg: 300,
    image: "/images/varieties/dark-baron.jpg",
  }),
  make({
    slug: "gale-gala",
    name: "Gale Gala",
    category: "apple",
    tagline: "First apple of our season",
    description:
      "Gale Gala opens the harvest in the second week of August. Thin skin, high sugar, and best eaten within a fortnight — we pack and dispatch these the same day they are picked.",
    taste: "Snappy, sweet, floral",
    colour: "Red stripes over yellow",
    season: "August",
    grade: "Extra Fancy · 65–80 mm",
    pricePerKg: 280,
    image: "/images/varieties/gale-gala.jpg",
    featured: true,
  }),
  make({
    slug: "redlum-gala",
    name: "Redlum Gala",
    category: "apple",
    tagline: "Sweetest of the early lot",
    description:
      "A high-colour Gala selection with a slightly larger fruit than Gale. Sweet enough that we never send it for juice — every crate goes as table fruit.",
    taste: "Honey-sweet, crunchy",
    colour: "Solid red over cream",
    season: "August – early September",
    grade: "Extra Fancy · 70–85 mm",
    pricePerKg: 270,
    image: "/images/varieties/redlum-gala.jpg",
  }),
  make({
    slug: "red-fuji",
    name: "Red Fuji",
    category: "apple",
    tagline: "Late, heavy and very sweet",
    description:
      "Fuji needs a long hanging season, which our altitude gives it. Picked last, stored best — Fuji is the apple still eating fresh in January.",
    taste: "Extremely sweet, dense, super juicy",
    colour: "Pink-red over yellow",
    season: "Late October – November",
    grade: "Extra Fancy · 75–95 mm",
    pricePerKg: 300,
    image: "/images/varieties/red-fuji.jpg",
  }),
  make({
    slug: "golden-delicious",
    name: "Golden Delicious",
    category: "apple",
    tagline: "The yellow one, and the pollinator",
    description:
      "Half the Golden trees in the orchard are there to pollinate the Delicious blocks — the fruit is a bonus, and a very good one. Russeted gold skin, no wax, no polish.",
    taste: "Soft, sweet, honey and pear notes",
    colour: "Clear yellow gold",
    season: "Late September – October",
    grade: "Fancy / Extra Fancy · 70–85 mm",
    pricePerKg: 200,
    image: "/images/varieties/golden-delicious.jpg",
  }),
  make({
    slug: "golden-spur",
    name: "Golden Spur",
    category: "apple",
    tagline: "Compact golden, cooking favourite",
    description:
      "Firmer than standard Golden and a little tarter. This is what the kitchen uses at home for pies, chutney and dried apple rings.",
    taste: "Sweet-tart, firm, holds shape when cooked",
    colour: "Golden with faint blush",
    season: "October",
    grade: "Fancy · 65–85 mm",
    pricePerKg: 190,
    image: "/images/varieties/golden-orchard.jpg",
  }),
  make({
    slug: "granny-smith",
    name: "Granny Smith",
    category: "apple",
    tagline: "Sharp, green and firm",
    description:
      "Grown on the coldest north-facing corner of the orchard. Hard, acidic and long keeping — the one variety we never run out of before spring.",
    taste: "Tart, very crisp, refreshing",
    colour: "Bright grass green",
    season: "October – November",
    grade: "Fancy / Extra Fancy · 70–90 mm",
    pricePerKg: 190,
    image: "/images/varieties/granny-smith.jpg",
  }),
  make({
    slug: "red-gold",
    name: "Red Gold",
    category: "apple",
    tagline: "Half red, half gold, all sweet",
    description:
      "A Golden Delicious sport that reddens on the sun-facing cheek. A favourite in the local mandi and increasingly in our home boxes.",
    taste: "Sweet, mild, juicy",
    colour: "Red over golden yellow",
    season: "Late September – October",
    grade: "Fancy / Extra Fancy · 70–85 mm",
    pricePerKg: 210,
    image: "/images/varieties/red-gold.jpg",
  }),
  make({
    slug: "tydemans-early",
    name: "Tydeman's Early Worcester",
    category: "apple",
    tagline: "The season opener",
    description:
      "Locally called the first apple of the year. Small, brilliant red and eaten within days of picking — we only sell it in 5 kg boxes because it does not store.",
    taste: "Juicy, strawberry-sweet, soft crunch",
    colour: "Bright cherry red",
    season: "Early August",
    grade: "Fancy · 60–75 mm",
    pricePerKg: 180,
    image: "/images/varieties/tydeman.jpg",
  }),
  make({
    slug: "king-rot",
    name: "King Rot",
    category: "apple",
    tagline: "Old Himachali favourite",
    description:
      "An old planting we have deliberately kept. Dark, dense fruit with an intensity the newer clones do not match — a small quantity every year, from the oldest trees on the farm.",
    taste: "Deep sweet, winey, firm",
    colour: "Dark maroon red",
    season: "October",
    grade: "Fancy · 65–85 mm",
    pricePerKg: 250,
    image: "/images/varieties/king-rot.jpg",
  }),
];

export const OTHERS: Product[] = [
  make({
    slug: "santa-rosa-plums",
    name: "Santa Rosa Plums",
    category: "fruit",
    tagline: "Peak of June",
    description:
      "Deep purple plums from the lower blocks, picked firm-ripe so they arrive whole and finish ripening on your counter.",
    taste: "Tart skin, sweet amber flesh",
    colour: "Purple-red with bloom",
    season: "June – July",
    grade: "Table grade",
    pricePerKg: 190,
    image: "/images/other/plums.jpg",
  }),
  make({
    slug: "apricots",
    name: "Himalayan Apricots",
    category: "fruit",
    tagline: "Short season, worth the wait",
    description:
      "Tree-ripened apricots from the older trees along the orchard boundary. Three weeks a year, nothing more.",
    taste: "Perfumed, sweet-tart, soft",
    colour: "Orange with red freckle",
    season: "June",
    grade: "Table grade",
    pricePerKg: 220,
    image: "/images/other/apricots.jpg",
  }),
  make({
    slug: "cherries",
    name: "Sweet Cherries",
    category: "fruit",
    tagline: "First harvest of the year",
    description:
      "Stemmed, hand-picked in the early morning and packed cold the same day. Sold in 2 kg and 5 kg boxes only.",
    taste: "Dense, sweet, wine-dark",
    colour: "Deep red to near black",
    season: "May – June",
    grade: "Premium",
    pricePerKg: 600,
    image: "/images/other/cherries.jpg",
    packs: [
      { kg: 2, price: 1200, label: "2 kg cherry box" },
      { kg: 5, price: 2850, label: "5 kg cherry box" },
    ],
  }),
  make({
    slug: "peaches",
    name: "Hill Peaches",
    category: "fruit",
    tagline: "Monsoon fruit",
    description:
      "Yellow-fleshed peaches grown between the apple rows. Juicy enough that we suggest eating them over a plate.",
    taste: "Very juicy, sweet, floral",
    colour: "Golden with red blush",
    season: "July – August",
    grade: "Table grade",
    pricePerKg: 180,
    image: "/images/other/peaches.jpg",
  }),
  make({
    slug: "pears",
    name: "Nashpati Pears",
    category: "fruit",
    tagline: "Crisp hill pears",
    description:
      "Firm, grainy hill pears — the kind that stay crunchy rather than turning buttery. Excellent keepers.",
    taste: "Crisp, mild sweet, refreshing",
    colour: "Green-gold with russet",
    season: "August – September",
    grade: "Table grade",
    pricePerKg: 160,
    image: "/images/other/pears.jpg",
  }),
  make({
    slug: "kiwi",
    name: "Hill Kiwi",
    category: "fruit",
    tagline: "Late winter fruit",
    description:
      "Grown on the pergolas near the water channel. Picked hard in November and ripened slowly through the winter.",
    taste: "Tangy-sweet, aromatic",
    colour: "Brown fuzz, emerald flesh",
    season: "November – December",
    grade: "Table grade",
    pricePerKg: 280,
    image: "/images/other/kiwi.jpg",
  }),
  make({
    slug: "walnuts",
    name: "Himalayan Walnuts",
    category: "nut",
    tagline: "In shell, sun dried",
    description:
      "From the walnut trees standing along the orchard road, some older than the orchard itself. Sun dried on the roof, never bleached.",
    taste: "Sweet, oily kernel, no bitterness",
    colour: "Natural pale shell",
    season: "September – October (available year round)",
    grade: "Kagzi, in shell",
    pricePerKg: 750,
    image: "/images/other/walnuts.jpg",
    packs: [
      { kg: 1, price: 750, label: "1 kg pouch" },
      { kg: 2, price: 1450, label: "2 kg pouch" },
      { kg: 5, price: 3500, label: "5 kg sack" },
    ],
  }),
  make({
    slug: "almonds",
    name: "Hill Almonds",
    category: "nut",
    tagline: "Small crop, in shell",
    description:
      "A small planting, harvested by hand. Thin shelled and sold whole so the kernel stays fresh.",
    taste: "Sweet, dense, mildly milky",
    colour: "Tan shell",
    season: "September (available year round)",
    grade: "In shell",
    pricePerKg: 900,
    image: "/images/other/almonds.jpg",
    packs: [
      { kg: 1, price: 900, label: "1 kg pouch" },
      { kg: 2, price: 1750, label: "2 kg pouch" },
    ],
  }),
  make({
    slug: "chilgoza",
    name: "Chilgoza Pine Nuts",
    category: "nut",
    tagline: "Wild harvested, very limited",
    description:
      "Sourced from the chilgoza forests of the higher belt through families we have bought from for years. Sold in 250 g and 500 g packs.",
    taste: "Buttery, resinous, rich",
    colour: "Long tan shells",
    season: "October – November",
    grade: "Wild, in shell",
    pricePerKg: 3600,
    image: "/images/other/chilgoza.jpg",
    packs: [
      { kg: 0.25, price: 950, label: "250 g pack" },
      { kg: 0.5, price: 1800, label: "500 g pack" },
      { kg: 1, price: 3500, label: "1 kg pack" },
    ],
  }),
  make({
    slug: "dried-apricots",
    name: "Sun-Dried Apricots",
    category: "nut",
    tagline: "Nothing added",
    description:
      "Our own apricots, halved and dried on the roof in the September sun. No sulphur, no sugar, no colour — so they are brown, not orange.",
    taste: "Chewy, intense, sweet-tart",
    colour: "Deep amber brown",
    season: "Available year round",
    grade: "Unsulphured",
    pricePerKg: 800,
    image: "/images/other/dried-apricots.jpg",
    packs: [
      { kg: 0.5, price: 420, label: "500 g pack" },
      { kg: 1, price: 800, label: "1 kg pack" },
    ],
  }),
];

const MONTHS = [
  "january",
  "february",
  "march",
  "april",
  "may",
  "june",
  "july",
  "august",
  "september",
  "october",
  "november",
  "december",
];

/** Pull the first and last month named in a free-text season string. */
function seasonWindow(season: string): { from: number; to: number } | null {
  const found: number[] = [];
  const lower = season.toLowerCase();
  const re = new RegExp(MONTHS.join("|"), "g");
  let m: RegExpExecArray | null = re.exec(lower);
  while (m) {
    found.push(MONTHS.indexOf(m[0]));
    m = re.exec(lower);
  }
  if (found.length === 0) return null;
  return { from: found[0], to: found[found.length - 1] };
}

/** Stable pseudo-random number from a string, so stock does not jump on reload. */
function seeded(slug: string, min: number, max: number): number {
  let h = 2166136261;
  for (let i = 0; i < slug.length; i++) {
    h ^= slug.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  const day = Math.floor(Date.now() / 86_400_000);
  const n = Math.abs((h ^ Math.imul(day, 2654435761)) % 1000) / 1000;
  return Math.round(min + n * (max - min));
}

const MONTH_NAME = (i: number) => MONTHS[((i % 12) + 12) % 12].replace(/^./, (c) => c.toUpperCase());

export function availabilityFor(p: Product, now = new Date()): Availability {
  const month = now.getMonth();
  const win = seasonWindow(p.season);

  if (p.soldOut) {
    return {
      state: "sold-out",
      label: "Season closed",
      note: "This block is finished for the year. Leave your number and we will call you first next season.",
      boxesLeft: 0,
      dispatch: "Next season",
    };
  }

  if (!win) {
    return {
      state: "picking",
      label: "In stock",
      note: "Packed to order from the store room at the farm.",
      boxesLeft: seeded(p.slug, 40, 180),
      dispatch: "Dispatched in 1–2 days",
    };
  }

  const inWindow = win.from <= win.to ? month >= win.from && month <= win.to : month >= win.from || month <= win.to;

  if (inWindow) {
    return {
      state: "picking",
      label: "Picking now",
      note: `Coming off the trees this week. Packed the same day it is picked and handed to transport by evening.`,
      boxesLeft: seeded(p.slug, 12, 90),
      dispatch: "Dispatched in 1–2 days",
    };
  }

  // Before the window this calendar year → pre-order. After it → cold store.
  const monthsUntil = (win.from - month + 12) % 12;
  if (monthsUntil <= 4) {
    return {
      state: "pre-order",
      label: "Pre-order",
      note: `Still on the tree. Picking starts ${MONTH_NAME(win.from)} — pre-orders are packed and sent in the order they came in.`,
      boxesLeft: seeded(p.slug, 20, 140),
      dispatch: `Ships from ${MONTH_NAME(win.from)}`,
    };
  }

  return {
    state: "cold-store",
    label: "Cold store",
    note: "Held in controlled-atmosphere store after harvest. Limited boxes, still firm, graded again before packing.",
    boxesLeft: seeded(p.slug, 4, 30),
    dispatch: "Dispatched in 2–3 days",
  };
}

export function withAvailability(p: Product, now = new Date()): Product {
  return { ...p, availability: availabilityFor(p, now) };
}

export const CATALOG: Product[] = [...APPLES, ...OTHERS];

export function findProduct(slug: string): Product | undefined {
  return CATALOG.find((p) => p.slug === slug);
}
