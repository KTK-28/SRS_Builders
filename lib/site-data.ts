const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetUrl(path: string): string {
  if (!path || path.startsWith("http://") || path.startsWith("https://")) return path;
  return path.startsWith("/") ? `${BASE_PATH}${path}` : `${BASE_PATH}/${path}`;
}

export type Status = "Ongoing" | "Completed";

export type Project = {
  slug: string;
  name: string;
  status: Status;
  city: "Jodhpur" | "Kuchaman" | "Ajmer";
  location: string;
  configuration: string;
  rera?: string;
  approval?: string;
  tagline: string;
  description: string;
  image: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  category: "Home buying" | "Living well" | "Insights" | "Architecture";
  date: string;
  readTime: string;
  excerpt: string;
  highlights: string[];
  body: string[];
  image: string;
};

export const projects: Project[] = [
  {
    slug: "sai-aashiyana",
    name: "Sai Aashiyana",
    status: "Ongoing",
    city: "Jodhpur",
    location: "Shikargarh, Jodhpur",
    configuration: "3 BHK Luxury Villas",
    rera: "RAJ/P/2024/3127",
    approval: "JDA Approved",
    tagline: "A quieter kind of luxury.",
    description:
      "A thoughtfully planned villa community shaped around light, privacy and the warmth of a well-made home.",
    image: assetUrl("/sai-aashiyana-hero.jpg"),
  },
  {
    slug: "sai-residency",
    name: "Sai Residency",
    status: "Completed",
    city: "Jodhpur",
    location: "Dali Bai Circle, Jodhpur",
    configuration: "3 BHK Villas",
    rera: "RAJ/P/2019/1123",
    tagline: "Everyday living, elevated.",
    description:
      "A completed 3 BHK villa community at Dali Bai Circle, Jodhpur from the SRS portfolio.",
    image: assetUrl("/sai-residency.jpg"),
  },
  {
    slug: "sai-enclave",
    name: "Sai Enclave",
    status: "Completed",
    city: "Jodhpur",
    location: "Nayapura Mandore, Jodhpur",
    configuration: "1, 2 BHK Apartments",
    rera: "RAJ/P/2020/1373",
    tagline: "Rooted in belonging.",
    description:
      "A completed 1 & 2 BHK apartment community in Nayapura Mandore, Jodhpur.",
    image: assetUrl("/sai-enclave.jpg"),
  },
  {
    slug: "sai-vaishali-nagar",
    name: "Sai Vaishali Nagar",
    status: "Ongoing",
    city: "Kuchaman",
    location: "Near Tehsil, Kuchaman",
    configuration: "3 BHK Villas",
    rera: "RAJ/P/2021/1669",
    tagline: "The next chapter.",
    description:
      "An ongoing 3 BHK villa development located near Tehsil in Kuchaman.",
    image: assetUrl("/sai-vaishali-nagar.jpg"),
  },
  {
    slug: "rangoli-aashiyana",
    name: "Rangoli Aashiyana",
    status: "Ongoing",
    city: "Ajmer",
    location: "Makadwali Road, Ajmer",
    configuration: "1, 2, 3 BHK Apartments",
    rera: "RAJ/P/2019/974",
    tagline: "Made for moments that stay.",
    description:
      "An ongoing 1, 2 & 3 BHK apartment development on Makadwali Road, Ajmer.",
    image: assetUrl("/rangoli-aashiyana.jpg"),
  },
];

export const blogs: BlogPost[] = [
  {
    slug: "choose-a-home-that-grows-with-you",
    title: "How to choose a home that grows with you",
    category: "Home buying",
    date: "Featured Guide",
    readTime: "4 min read",
    excerpt:
      "From flexible ground-floor suites for elders to dual-terrace upper floors and clear RERA documentation, discover what separates a lasting residence from a short-term purchase.",
    highlights: [
      "Look for both Ground & First Floor master suites for multi-generational ease",
      "Prioritize wide internal paver roads (30 ft & 40 ft) over cramped lanes",
      "Verify RERA registration, utility ducting, and open-to-sky cross ventilation",
    ],
    body: [
      "A well-planned home adapts gracefully as family priorities evolve. In a 25 × 50 villa footprint, having a full master suite on the ground floor means aging parents never have to climb stairs daily, while upper-level bedrooms and covered sit-out terraces give younger family members private retreat space.",
      "Beyond the walls of your home, community infrastructure defines day-to-day comfort. Paved driveways, underground electrical cabling, gated 24×7 security, and dedicated green pockets protect both your privacy and long-term neighborhood value.",
      "Always review RERA documentation, plot orientation, and future maintenance provisions before committing—clarity on paper ensures peace of mind for decades.",
    ],
    image: assetUrl("/sai-aashiyana-hero.jpg"),
  },
  {
    slug: "considered-villa-living-in-jodhpur",
    title: "A guide to considered villa living in Jodhpur",
    category: "Living well",
    date: "Featured Guide",
    readTime: "5 min read",
    excerpt:
      "Orientation, shade, and courtyard breezes matter deeply in Marwar's climate. Here is how East- and West-facing 25×50 villa layouts harness natural light while staying cool.",
    highlights: [
      "East-facing Purva plans capture soft sunrise light in the drawing room and garden",
      "West-facing Paschim plans pair South-East Agni Kon kitchens with 40 ft spine roads",
      "Open-to-sky (OTS) shafts create continuous natural cross-ventilation",
    ],
    body: [
      "Living well in Jodhpur starts with how a residence responds to sun path and breeze. Morning sun from the East brings warmth into front landscape gardens and drawing spaces, whereas Western plots enjoy golden afternoon light along wider main boulevards while keeping sleeping quarters tucked toward the quieter rear.",
      "On both East- and West-facing 25 × 50 villa designs at Sai Aashiyana, triple open ventilation zones—a front garden lawn, covered first-floor sit-out terrace, and rear utility OTS shaft—pull fresh air through the central dining lobby without overheating interiors.",
      "Combined with shaded elders' seating corners, jogging tracks, and lush community parks steps from your gate, everyday life slows into a calmer, more connected rhythm.",
    ],
    image: assetUrl("/sai-residency.jpg"),
  },
  {
    slug: "why-location-is-more-than-an-address",
    title: "Why location is more than an address",
    category: "Insights",
    date: "Featured Guide",
    readTime: "4 min read",
    excerpt:
      "Across Jodhpur, Kuchaman, and Ajmer, the value of a residential enclave grows out of daily connectivity, civic proximity, and established neighborhoods.",
    highlights: [
      "Jodhpur: Shikargarh, Dali Bai Circle & Nayapura Mandore residential corridors",
      "Kuchaman: Tehsil proximity for calm, civic-connected 3 BHK villa living",
      "Ajmer: Makadwali Road apartment connectivity in central Rajasthan",
    ],
    body: [
      "When evaluating a neighborhood, raw distance matters far less than daily friction: how easily children reach schools, how quickly families reach markets or medical care, and whether main approach roads stay calm and uncluttered.",
      "Across Rajasthan—whether in Shikargarh, Dali Bai Circle, and Nayapura Mandore in Jodhpur, near Tehsil in Kuchaman, or on Makadwali Road in Ajmer—each SRS Build Ventures address is chosen for balanced access to urban essentials alongside peaceful internal streetscapes.",
      "Pair strong micro-location fundamentals with shared amenities like a neighborhood commercial store, community temple, and landscaped parks, and your address becomes a genuinely self-sustaining community.",
    ],
    image: assetUrl("/rangoli-aashiyana.jpg"),
  },
  {
    slug: "east-vs-west-facing-vastu-planning",
    title: "East vs West facing plots: Understanding 25×50 Vastu layouts",
    category: "Architecture",
    date: "Design Note",
    readTime: "5 min read",
    excerpt:
      "Inside the architectural thinking behind our mirrored yet tailored 2,035 sq.ft. built-up villa blueprints for East-facing and West-facing parcels.",
    highlights: [
      "25' × 50' parcel engineered into 2,035 Sq.Ft. built-up & 1,387 Sq.Ft. carpet area",
      "Kitchens intentionally positioned in Agni Kon (South-East) for both orientations",
      "Double-height curved stairwell voids bring light right into the Brahmasthan lobby",
    ],
    body: [
      "A common mistake in township planning is flipping a single floor plan horizontally without respecting Vastu or sun exposure. For an East-facing plot, the kitchen sits cleanly at the front-south Agni Kon beside the passage, while the master bedroom rests in the quiet South-West Nairutya corner.",
      "On a West-facing plot, however, the compass flips—so our architects placed the 9'5\" × 12'0\" modular kitchen at the rear South-East corner (Agni Kon), anchored by a generous 18'0\" × 14'6\" central dining lobby with a sweeping curved staircase and walk-in dressing corridor.",
      "Both blueprints preserve the exact 3 BHK + Lounge comfort, private parking bay, landscape lawn, and breezy covered terrace—ensuring neither orientation compromises on light, Vastu harmony, or usability.",
    ],
    image: assetUrl("/sai-vaishali-nagar.jpg"),
  },
];
