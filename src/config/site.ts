/**
 * Business details used across the whole site.
 *
 * ⚠️  Every value wrapped in [square brackets] or marked PLACEHOLDER is not
 * real yet. Replace them with your genuine details before going live.
 * Nothing here has been invented on your behalf: the business name is taken
 * from the project folder name and can be changed below.
 */

export const site = {
  name: "Trowelled",
  /** Short line used under the logo and in search results. */
  tagline: "Tiling & Waterproofing",
  description:
    "Every tile fully trowelled, never spot fixed. Bathroom, kitchen, floor, wall and outdoor tiling and waterproofing. Free quotes.",
  /** Public URL of the site, used for SEO metadata. Set NEXT_PUBLIC_SITE_URL in production. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  locale: "en_AU",
  currency: "AUD",

  // PLACEHOLDER — replace all contact details.
  phone: {
    display: "04XX XXX XXX",
    /** International format without spaces, used for tel: and WhatsApp links. */
    e164: "+61400000000",
  },
  whatsapp: {
    /** Digits only, including country code, no "+". */
    number: "61400000000",
    message:
      "Hi, I found you through your website and I'd like a quote for a tiling project.",
  },
  email: "hello@yourdomain.com.au",
  /** Leave address null if you work from home and don't want it published. */
  address: null as null | {
    street: string;
    suburb: string;
    region: string;
    postcode: string;
    country: string;
  },
  hours: [
    { days: "Mon – Fri", time: "[7:00am – 5:00pm]" },
    { days: "Saturday", time: "[By appointment]" },
  ],

  // PLACEHOLDER — credentials. Only list what you can verify.
  credentials: {
    yearsExperience: "[X]",
    licence: "[Licence No. XXXXXX]",
    abn: "[ABN XX XXX XXX XXX]",
    insurance: "[Public liability insurance — insurer & cover]",
    warranty: "[Workmanship warranty — e.g. X years]",
  },

  // PLACEHOLDER — the suburbs/regions you actually service.
  serviceAreas: [
    "[Service area 1]",
    "[Service area 2]",
    "[Service area 3]",
    "[Service area 4]",
    "[Service area 5]",
    "[Service area 6]",
  ],

  // Set a URL to show the link; null hides it.
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    google: null as string | null,
    houzz: null as string | null,
  },

  /**
   * Google Business Profile reviews summary. Copy these exactly from your
   * profile. While null, the site shows a clearly labelled placeholder.
   */
  googleReviews: {
    rating: null as number | null,
    count: null as number | null,
    url: null as string | null,
  },

  /** hipages rating (provided by the business). Add your hipages profile URL to link it. */
  hipages: {
    rating: 5,
    url: null as string | null,
  },
} as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Services", href: "/#services" },
  { label: "Process", href: "/#process" },
  { label: "Projects", href: "/#projects" },
  { label: "Cost Calculator", href: "/calculator" },
  { label: "Contact", href: "#contact" },
] as const;

export const telHref = `tel:${site.phone.e164}`;
export const mailHref = `mailto:${site.email}`;
export const whatsappHref = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;
