export type TripVibe = "Honeymoon" | "Relax & Wellness" | "Adventure" | "Family";
export type BudgetTier = "Thoughtful ($2,500)" | "Balanced ($4,500)" | "Luxury ($8,500+)";

export interface ResortOption {
  id: string;
  name: string;
  area: "Soufrière (Pitons)" | "Gros Islet / Rodney Bay" | "Marigot Bay" | "Cap Estate";
  category: "All-Inclusive" | "Rainforest Sanctuary" | "Boutique Beach";
  vibes: TripVibe[];
  budgetMatch: BudgetTier[];
  nightlyEstimate: number;
  highlight: string;
  description: string;
  image: string;
  isSandals?: boolean;
  driveFromUvf: string;
}

export interface ExcursionOption {
  id: string;
  title: string;
  duration: string;
  pricePerPerson: number;
  tag: string;
  summary: string;
  viatorQuery: string;
  image: string;
}

export const POPULAR_ORIGINS = [
  { code: "JFK", label: "New York (JFK)" },
  { code: "MIA", label: "Miami (MIA)" },
  { code: "ATL", label: "Atlanta (ATL)" },
  { code: "CLT", label: "Charlotte (CLT)" },
  { code: "ORD", label: "Chicago (ORD)" },
  { code: "YYZ", label: "Toronto (YYZ)" },
  { code: "LHR", label: "London (LHR)" },
];

export const RESORT_OPTIONS: ResortOption[] = [
  {
    id: "sandals-grande",
    name: "Sandals Grande St. Lucian",
    area: "Gros Islet / Rodney Bay",
    category: "All-Inclusive",
    vibes: ["Honeymoon", "Relax & Wellness"],
    budgetMatch: ["Balanced ($4,500)", "Luxury ($8,500+)"],
    nightlyEstimate: 780,
    highlight: "Overwater Bungalows & Calm Mile-Long Bay",
    description:
      "Set on its own peninsula with calm turquoise swimming water on one side and Atlantic breezes on the other, plus 12 restaurants and unlimited water sports.",
    image: "/images/resort-suite.jpg",
    isSandals: true,
    driveFromUvf: "80 mins from UVF",
  },
  {
    id: "ladera-resort",
    name: "Ladera Resort",
    area: "Soufrière (Pitons)",
    category: "Rainforest Sanctuary",
    vibes: ["Honeymoon", "Relax & Wellness", "Adventure"],
    budgetMatch: ["Luxury ($8,500+)"],
    nightlyEstimate: 950,
    highlight: "Open-Wall Suites Above the Pitons",
    description:
      "Intimate rainforest suites crafted from tropical hardwoods with private heated plunge pools looking directly between Gros and Petit Piton.",
    image: "/images/resort-suite.jpg",
    driveFromUvf: "40 mins from UVF",
  },
  {
    id: "fond-doux",
    name: "Fond Doux Eco Resort",
    area: "Soufrière (Pitons)",
    category: "Rainforest Sanctuary",
    vibes: ["Relax & Wellness", "Adventure", "Family"],
    budgetMatch: ["Thoughtful ($2,500)", "Balanced ($4,500)"],
    nightlyEstimate: 310,
    highlight: "19th-Century Cocoa Plantation in the Rainforest",
    description:
      "Lush hillside cottages surrounded by organic cocoa groves, close to Sulphur Springs, Toraille Waterfall, and Piton trailheads.",
    image: "/images/hero-pitons.jpg",
    driveFromUvf: "40 mins from UVF",
  },
  {
    id: "sandals-halcyon",
    name: "Sandals Halcyon Beach",
    area: "Gros Islet / Rodney Bay",
    category: "All-Inclusive",
    vibes: ["Honeymoon", "Relax & Wellness"],
    budgetMatch: ["Thoughtful ($2,500)", "Balanced ($4,500)"],
    nightlyEstimate: 590,
    highlight: "Garden-Style Calm & Quiet Palms",
    description:
      "Known as Saint Lucia's quietest, most garden-filled all-inclusive—ideal if you want lush greenery, beachfront tranquility, and exchange privileges at all 3 Sandals.",
    image: "/images/resort-suite.jpg",
    isSandals: true,
    driveFromUvf: "70 mins from UVF",
  },
  {
    id: "zoetry-marigot",
    name: "Zoëtry Marigot Bay",
    area: "Marigot Bay",
    category: "Boutique Beach",
    vibes: ["Relax & Wellness", "Family", "Honeymoon"],
    budgetMatch: ["Balanced ($4,500)", "Luxury ($8,500+)"],
    nightlyEstimate: 540,
    highlight: "Emerald Cove Sanctuary & Yacht Marina",
    description:
      "Tucked inside a sheltered green bay framed by steep palm ridges, offering private boat shuttles to the beach and serene spa rituals.",
    image: "/images/catamaran-pitons.jpg",
    driveFromUvf: "60 mins from UVF",
  },
  {
    id: "harbor-club",
    name: "Harbor Club Saint Lucia",
    area: "Gros Islet / Rodney Bay",
    category: "Boutique Beach",
    vibes: ["Family", "Adventure"],
    budgetMatch: ["Thoughtful ($2,500)", "Balanced ($4,500)"],
    nightlyEstimate: 265,
    highlight: "Walkable Marina & Easy Beach Access",
    description:
      "Crisp, modern marina-side hotel steps from Rodney Bay dining, Reduit Beach, and Friday night street culture—great value per night.",
    image: "/images/catamaran-pitons.jpg",
    driveFromUvf: "75 mins from UVF",
  },
];

export const EXCURSION_OPTIONS: ExcursionOption[] = [
  {
    id: "uvf-transfer",
    title: "Private UVF Airport Transfer (Door-to-Resort)",
    duration: "40–85 mins",
    pricePerPerson: 65,
    tag: "Essential Arrival",
    summary:
      "Skip taxi haggling at Hewanorra (UVF) after landing. Air-conditioned private SUV with chilled Piton beer or coconut water along the coastal road.",
    viatorQuery: "UVF Hewanorra private airport transfer",
    image: "/images/hero-pitons.jpg",
  },
  {
    id: "pitons-catamaran",
    title: "Soufrière Catamaran Sail, Snorkel & Mud Bath",
    duration: "Full Day (7 hrs)",
    pricePerPerson: 155,
    tag: "Top Booked",
    summary:
      "Glide past Marigot Bay and the twin Pitons, soak in the volcanic Sulphur Springs mud bath, rinse at Toraille Waterfall, and snorkel Sugar Beach.",
    viatorQuery: "Saint Lucia Pitons catamaran snorkel mud bath",
    image: "/images/catamaran-pitons.jpg",
  },
  {
    id: "gros-piton-hike",
    title: "Guided Gros Piton Summit Hike",
    duration: "4–5 hrs",
    pricePerPerson: 95,
    tag: "Adventure",
    summary:
      "Early-morning guided climb up the UNESCO Piton ridge with sweeping views over Petit Piton, the Caribbean Sea, and lush rainforest.",
    viatorQuery: "Gros Piton guided hike",
    image: "/images/hero-pitons.jpg",
  },
  {
    id: "chocolate-farm",
    title: "Tree-to-Bar Chocolate & Estate Tasting",
    duration: "2.5 hrs",
    pricePerPerson: 85,
    tag: "Calm & Local",
    summary:
      "Walk shaded cacao groves in Soufrière, roast your own beans, and craft dark Saint Lucian chocolate overlooking Petit Piton.",
    viatorQuery: "Saint Lucia chocolate making tour Soufriere",
    image: "/images/resort-suite.jpg",
  },
];

export interface ItineraryDay {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  localTip: string;
}

export interface GeneratedTripPlan {
  headline: string;
  summary: string;
  nights: number;
  estimatedFlightPerPerson: number;
  estimatedTotalForGroup: number;
  flightNote: string;
  recommendedResort: ResortOption;
  alternateResort: ResortOption;
  recommendedTransfer: ExcursionOption;
  recommendedExcursions: ExcursionOption[];
  days: ItineraryDay[];
  poweredBy: "live" | "curated";
}
