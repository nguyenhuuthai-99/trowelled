import {
  pricing,
  type ComplexityId,
  type ExtraId,
  type ProjectTypeId,
} from "@/config/pricing";

export type EstimateInput = {
  projectType: ProjectTypeId;
  width: number;
  length: number;
  complexity: ComplexityId;
  extras: ExtraId[];
};

export type EstimateLine = { label: string; detail: string; amount: number };

export type Estimate = {
  area: number;
  lines: EstimateLine[];
  subtotal: number;
  minimumApplied: boolean;
  total: number;
  low: number;
  high: number;
};

const round2 = (n: number) => Math.round(n * 100) / 100;
/** Ranges are rounded to the nearest $10 so they read as estimates, not quotes. */
const round10 = (n: number) => Math.round(n / 10) * 10;

export function calculateArea(width: number, length: number) {
  if (!Number.isFinite(width) || !Number.isFinite(length) || width <= 0 || length <= 0) return 0;
  return round2(width * length);
}

export function calculateEstimate(input: EstimateInput): Estimate | null {
  const type = pricing.projectTypes.find((t) => t.id === input.projectType);
  const complexity = pricing.complexity.find((c) => c.id === input.complexity);
  const area = calculateArea(input.width, input.length);
  if (!type || !complexity || area <= 0) return null;

  const lines: EstimateLine[] = [];
  const rate = round2(type.labourPerM2 * complexity.multiplier);
  lines.push({
    label: `${type.label} tiling`,
    detail:
      complexity.multiplier === 1
        ? `${area} m² × $${rate}/m²`
        : `${area} m² × $${rate}/m² (${complexity.label.toLowerCase()})`,
    amount: round2(area * rate),
  });

  for (const extra of pricing.extras) {
    if (!input.extras.includes(extra.id)) continue;
    lines.push({
      label: extra.label,
      detail: `${area} m² × $${extra.perM2}/m²`,
      amount: round2(area * extra.perM2),
    });
  }

  const subtotal = round2(lines.reduce((sum, l) => sum + l.amount, 0));
  const minimumApplied = subtotal < type.minimumCharge;
  const total = Math.max(subtotal, type.minimumCharge);

  return {
    area,
    lines,
    subtotal,
    minimumApplied,
    total,
    low: round10(total * pricing.range.low),
    high: round10(total * pricing.range.high),
  };
}

export function formatCurrency(n: number, fractionDigits = 0) {
  return new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: fractionDigits,
    maximumFractionDigits: fractionDigits,
  }).format(n);
}
