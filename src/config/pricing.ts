/**
 * Cost calculator pricing.
 *
 * ⚠️  EXAMPLE RATES ONLY. These numbers exist so the calculator works. They are
 * not your prices. Replace every value with your own rates before going live.
 *
 * All amounts are in the site currency (see src/config/site.ts) per square metre
 * unless stated otherwise.
 */

export type ProjectTypeId =
  | "bathroom"
  | "kitchen"
  | "floor"
  | "wall"
  | "outdoor"
  | "renovation";

export type ComplexityId = "standard" | "moderate" | "complex";

export type ExtraId = "removal" | "preparation" | "waterproofing" | "screeding";

export type PricingConfig = {
  taxNote: string;
  projectTypes: {
    id: ProjectTypeId;
    label: string;
    description: string;
    labourPerM2: number;
    minimumCharge: number;
  }[];
  complexity: {
    id: ComplexityId;
    label: string;
    description: string;
    multiplier: number;
  }[];
  extras: { id: ExtraId; label: string; description: string; perM2: number }[];
  range: { low: number; high: number };
  dimensionLimits: { min: number; max: number };
  notes: string[];
};

export const pricing: PricingConfig = {
  /** Shown next to totals. */
  taxNote: "Includes GST", // PLACEHOLDER — confirm how you quote.

  projectTypes: [
    {
      id: "bathroom",
      label: "Bathroom",
      description: "Floor and wall tiling for bathrooms, showers and ensuites",
      labourPerM2: 120,
      minimumCharge: 1500,
    },
    {
      id: "kitchen",
      label: "Kitchen splashback",
      description: "Splashbacks and feature walls",
      labourPerM2: 110,
      minimumCharge: 600,
    },
    {
      id: "floor",
      label: "Floor tiling",
      description: "Living areas, hallways and laundries",
      labourPerM2: 75,
      minimumCharge: 800,
    },
    {
      id: "wall",
      label: "Wall tiling",
      description: "Feature walls and full-height wall tiling",
      labourPerM2: 85,
      minimumCharge: 700,
    },
    {
      id: "outdoor",
      label: "Outdoor & alfresco",
      description: "Patios, balconies, alfresco and pool surrounds",
      labourPerM2: 95,
      minimumCharge: 1000,
    },
    {
      id: "renovation",
      label: "Full renovation",
      description: "Multi-area tiling as part of a renovation",
      labourPerM2: 140,
      minimumCharge: 3000,
    },
  ],

  complexity: [
    {
      id: "standard",
      label: "Standard",
      description: "Regular tile sizes, straight lay, few cuts",
      multiplier: 1,
    },
    {
      id: "moderate",
      label: "Moderate",
      description: "Niches, feature strips, more cuts or offset patterns",
      multiplier: 1.2,
    },
    {
      id: "complex",
      label: "Complex",
      description: "Large-format, herringbone, mosaics or mitred edges",
      multiplier: 1.45,
    },
  ],

  extras: [
    {
      id: "removal",
      label: "Tile removal",
      description: "Remove and dispose of existing tiles",
      perM2: 35,
    },
    {
      id: "preparation",
      label: "Surface preparation",
      description: "Grinding, priming and patching substrate",
      perM2: 20,
    },
    {
      id: "waterproofing",
      label: "Waterproofing",
      description: "Membrane system to the relevant standard",
      perM2: 55,
    },
    {
      id: "screeding",
      label: "Screeding",
      description: "Floor levelling or falls to waste",
      perM2: 45,
    },
  ],

  /** The estimate is shown as a range around the calculated total. */
  range: { low: 0.9, high: 1.15 },

  /** Limits for the width / length inputs, in metres. */
  dimensionLimits: { min: 0.1, max: 100 },

  /** Shown under the breakdown. */
  notes: [
    "Excludes the supply of tiles, unless agreed otherwise.",
    "Indicative only. Your final price is confirmed after an on-site measure.",
  ],
};
