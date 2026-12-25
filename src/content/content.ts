/**
 * Editable website content.
 *
 * Items with `placeholder: true` are not real yet. They are labelled
 * "Placeholder" on the site. Replace them with genuine content (real
 * reviews, real partner logos, your own project photos) and set
 * `placeholder: false`, or remove the field.
 */

export type ServiceId =
  | "bathroom"
  | "kitchen"
  | "floor"
  | "wall"
  | "outdoor"
  | "waterproofing"
  | "renovation";

export const services: {
  id: ServiceId;
  title: string;
  summary: string;
  points: string[];
  image?: { src: string; alt: string };
}[] = [
  {
    id: "bathroom",
    title: "Bathroom Tiling",
    summary:
      "Showers, ensuites and full bathrooms. Correct falls, aligned joints.",
    points: ["Showers & niches", "Feature walls", "Large-format tiles"],
    image: {
      src: "/images/placeholder/walk-in-shower.jpg",
      alt: "Bright bathroom with a frameless glass shower and white wall tiles",
    },
  },
  {
    id: "kitchen",
    title: "Kitchen Tiling",
    summary:
      "Splashbacks and floors, set out for even cuts and clean edges.",
    points: ["Splashbacks", "Kitchen floors", "Feature patterns"],
    image: {
      src: "/images/placeholder/kitchen-splashback.jpg",
      alt: "White kitchen with a hexagonal tiled splashback",
    },
  },
  {
    id: "outdoor",
    title: "Outdoor Tiling",
    summary:
      "Patios, balconies and pool surrounds, laid to proper falls.",
    points: ["Alfresco & patios", "Balconies", "Pool surrounds"],
    image: {
      src: "/images/placeholder/outdoor-pool.jpg",
      alt: "Outdoor pool surrounded by stone-look paving tiles",
    },
  },
  {
    id: "floor",
    title: "Floor Tiling",
    summary:
      "Living areas, hallways and laundries. Flat, level, solid.",
    points: ["Living areas", "Laundries", "Hallways"],
  },
  {
    id: "wall",
    title: "Wall Tiling",
    summary:
      "Feature walls to full-height tiling, with clean mitres and trims.",
    points: ["Feature walls", "Mitred edges", "Full-height tiling"],
  },
  {
    id: "waterproofing",
    title: "Waterproofing",
    summary:
      "Wet areas and balconies, done to standard before any tile goes down.",
    points: ["Wet areas", "Balconies", "Compliance documentation"],
  },
  {
    id: "renovation",
    title: "Renovations",
    summary:
      "Strip-out to finish, on your builder's schedule or with your trades.",
    points: ["Strip-outs", "Screeding", "Trade coordination"],
  },
];

export const processSteps = [
  {
    title: "Enquiry",
    text: "Form, phone or WhatsApp. Photos help.",
  },
  {
    title: "Consultation",
    text: "We measure, check the substrate and plan the layout.",
  },
  {
    title: "Preparation",
    text: "Protect, strip, level, screed and waterproof.",
  },
  {
    title: "Installation",
    text: "Every tile fully trowelled. Never spot fixed.",
  },
  {
    title: "Inspection",
    text: "Levels, joints, falls and silicone, checked.",
  },
  {
    title: "Handover",
    text: "A walkthrough, care tips and a clean site.",
  },
];

export const whyChooseUs = [
  { title: "No spot fixing", text: "Full adhesive coverage under every tile." },
  { title: "Attention to detail", text: "Balanced cuts, straight lines, neat trims." },
  { title: "Reliability", text: "On time, on schedule, kept informed." },
  { title: "Transparent pricing", text: "Written, itemised quotes. No surprises." },
  { title: "Professionalism", text: "A tidy site and respect for your home." },
];

/**
 * PLACEHOLDER reviews. Paste genuine reviews word-for-word (with the
 * customer's permission) and keep `source` accurate.
 */
export const testimonials: {
  quote: string;
  name: string;
  suburb: string;
  project: string;
  rating: number | null;
  source: "google" | "direct";
  placeholder?: boolean;
}[] = [
  {
    quote:
      "Paste a genuine customer review here, word for word. Longer reviews that mention the project, the communication and the finish build the most trust.",
    name: "[Customer name]",
    suburb: "[Suburb]",
    project: "[Bathroom renovation]",
    rating: null,
    source: "google",
    placeholder: true,
  },
  {
    quote:
      "Paste a second genuine review here. Use the customer's first name and suburb only, with their permission.",
    name: "[Customer name]",
    suburb: "[Suburb]",
    project: "[Kitchen splashback]",
    rating: null,
    source: "google",
    placeholder: true,
  },
  {
    quote:
      "Paste a third genuine review here. Set the star rating exactly as it was given.",
    name: "[Customer name]",
    suburb: "[Suburb]",
    project: "[Outdoor alfresco]",
    rating: null,
    source: "google",
    placeholder: true,
  },
];

/**
 * PLACEHOLDER — builders, designers or companies you genuinely work with.
 * Add a logo file to /public/logos and set `logo`, or leave it unset to show
 * the name as text.
 */
export const partners: { name: string; logo?: string; url?: string; placeholder?: boolean }[] =
  Array.from({ length: 8 }, (_, i) => ({
    name: `[Partner ${i + 1}]`,
    placeholder: true,
  }));

/**
 * PLACEHOLDER — the product brands you actually use, grouped by category.
 */
export const brands: {
  category: string;
  items: { name: string; logo?: string; placeholder?: boolean }[];
}[] = [
  { category: "Tiles", items: [{ name: "[Tile brand]", placeholder: true }, { name: "[Tile brand]", placeholder: true }] },
  { category: "Adhesives", items: [{ name: "[Adhesive brand]", placeholder: true }, { name: "[Adhesive brand]", placeholder: true }] },
  { category: "Grout", items: [{ name: "[Grout brand]", placeholder: true }, { name: "[Grout brand]", placeholder: true }] },
  { category: "Waterproofing", items: [{ name: "[Membrane brand]", placeholder: true }, { name: "[Membrane brand]", placeholder: true }] },
];

export type GalleryCategory = "Bathroom" | "Kitchen" | "Outdoor" | "Feature";

/**
 * PLACEHOLDER — these are licensed stock photos (Unsplash) standing in for
 * your own work. Replace with photos of projects you completed.
 */
export const gallery: {
  src: string;
  alt: string;
  title: string;
  location: string;
  category: GalleryCategory;
  width: number;
  height: number;
  placeholder?: boolean;
}[] = [
  { src: "/images/placeholder/marble-vanity.jpg", alt: "Marble-look wall tiles behind a double vanity with round mirrors", title: "Marble-look ensuite", location: "[Suburb]", category: "Bathroom", width: 1800, height: 1225, placeholder: true },
  { src: "/images/placeholder/kitchen-island.jpg", alt: "Kitchen with a mosaic tile splashback, white benchtop and timber stools", title: "Kitchen splashback", location: "[Suburb]", category: "Kitchen", width: 1800, height: 2700, placeholder: true },
  { src: "/images/placeholder/shower-niche.jpg", alt: "Bathroom with grey floor tiles, glass shower and patterned feature tile", title: "Family bathroom", location: "[Suburb]", category: "Bathroom", width: 1800, height: 1202, placeholder: true },
  { src: "/images/placeholder/outdoor-pool.jpg", alt: "Pool surrounded by stone-look outdoor tiles", title: "Pool surround", location: "[Suburb]", category: "Outdoor", width: 1800, height: 1200, placeholder: true },
  { src: "/images/placeholder/copper-bath.jpg", alt: "Copper freestanding bath on large stone-look floor tiles, with matching large-format wall tiles", title: "Stone-look large format", location: "[Suburb]", category: "Feature", width: 1800, height: 2700, placeholder: true },
  { src: "/images/placeholder/hero-bathroom.jpg", alt: "Bathroom with large-format grey marble-look tiles, a floating vanity with black basins and backlit mirrors", title: "Marble-look bathroom", location: "[Suburb]", category: "Bathroom", width: 2400, height: 1600, placeholder: true },
  { src: "/images/placeholder/bathroom-timber.jpg", alt: "Grey tiled bathroom with timber batten wall and built-in bath", title: "Ensuite renovation", location: "[Suburb]", category: "Bathroom", width: 1800, height: 1350, placeholder: true },
  { src: "/images/placeholder/kitchen-splashback.jpg", alt: "White kitchen with hexagonal tiled splashback", title: "Hexagon splashback", location: "[Suburb]", category: "Kitchen", width: 1800, height: 1200, placeholder: true },
  { src: "/images/placeholder/freestanding-bath.jpg", alt: "White bathroom with freestanding bath and large-format tiles", title: "Main bathroom", location: "[Suburb]", category: "Bathroom", width: 1800, height: 1202, placeholder: true },
];

/** PLACEHOLDER — a before/after pair. Use photos of the same room. */
export const beforeAfter: {
  title: string;
  location: string;
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  placeholder?: boolean;
} | null = {
  title: "Bathroom renovation",
  location: "[Suburb]",
  before: { src: "/images/placeholder/before-bathroom.jpg", alt: "Bathroom before renovation, with chequered floor tiles" },
  after: { src: "/images/placeholder/bathroom-timber.jpg", alt: "Bathroom after renovation, with grey large-format tiles, a built-in bath and timber battens" },
  placeholder: true,
};
