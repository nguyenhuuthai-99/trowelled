"use client";

import { useId, useMemo, useState } from "react";
import { pricing, type ComplexityId, type ExtraId, type ProjectTypeId } from "@/config/pricing";
import { calculateArea, calculateEstimate, formatCurrency } from "@/lib/estimate";
import { services } from "@/content/content";
import { ArrowRight, Check } from "./ui";
import { PREFILL_EVENT, type QuotePrefill } from "./quote-prefill";

/** Maps calculator project types onto the contact form's service list. */
const serviceForType: Record<ProjectTypeId, string> = {
  bathroom: services.find((s) => s.id === "bathroom")!.title,
  kitchen: services.find((s) => s.id === "kitchen")!.title,
  floor: services.find((s) => s.id === "floor")!.title,
  wall: services.find((s) => s.id === "wall")!.title,
  outdoor: services.find((s) => s.id === "outdoor")!.title,
  renovation: services.find((s) => s.id === "renovation")!.title,
};

function parseDim(v: string) {
  const n = Number(v.replace(",", "."));
  return Number.isFinite(n) ? n : NaN;
}

export function CostCalculator() {
  const uid = useId();
  const [projectType, setProjectType] = useState<ProjectTypeId>(pricing.projectTypes[0].id);
  const [width, setWidth] = useState("");
  const [length, setLength] = useState("");
  const [complexity, setComplexity] = useState<ComplexityId>("standard");
  const [extras, setExtras] = useState<ExtraId[]>([]);
  const [touched, setTouched] = useState({ width: false, length: false });

  const { min, max } = pricing.dimensionLimits;
  const dimError = (raw: string) => {
    if (!raw.trim()) return "Required";
    const n = parseDim(raw);
    if (Number.isNaN(n)) return "Enter a number";
    if (n < min) return `Minimum ${min} m`;
    if (n > max) return `Maximum ${max} m`;
    return null;
  };
  const wErr = dimError(width);
  const lErr = dimError(length);
  const valid = !wErr && !lErr;
  const area = valid ? calculateArea(parseDim(width), parseDim(length)) : 0;

  const estimate = useMemo(
    () =>
      valid
        ? calculateEstimate({ projectType, width: parseDim(width), length: parseDim(length), complexity, extras })
        : null,
    [valid, projectType, width, length, complexity, extras],
  );

  const toggleExtra = (id: ExtraId) =>
    setExtras((cur) => (cur.includes(id) ? cur.filter((e) => e !== id) : [...cur, id]));

  const typeLabel = pricing.projectTypes.find((t) => t.id === projectType)!.label;
  const complexityLabel = pricing.complexity.find((c) => c.id === complexity)!.label;

  const requestQuote = () => {
    const extrasLabels = pricing.extras.filter((e) => extras.includes(e.id)).map((e) => e.label);
    const lines = [
      `Cost calculator estimate:`,
      `• Project: ${typeLabel}`,
      estimate ? `• Area: ${width} m × ${length} m = ${estimate.area} m²` : null,
      `• Complexity: ${complexityLabel}`,
      `• Extras: ${extrasLabels.length ? extrasLabels.join(", ") : "None"}`,
      estimate ? `• Indicative range: ${formatCurrency(estimate.low)} – ${formatCurrency(estimate.high)}` : null,
      ``,
      `More details: `,
    ].filter((l) => l !== null);
    const detail: QuotePrefill = { service: serviceForType[projectType], description: lines.join("\n") };
    window.dispatchEvent(new CustomEvent(PREFILL_EVENT, { detail }));
    document.getElementById("contact")?.scrollIntoView({ block: "start" });
    // Move focus to the form for keyboard and screen-reader users.
    window.setTimeout(() => document.getElementById("quote-name")?.focus({ preventScroll: true }), 400);
  };

  return (
    <section id="calculator" aria-labelledby="calculator-heading" className="bg-stone-100 pb-24 pt-14 sm:pb-32 sm:pt-20">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="eyebrow">Cost calculator</p>
            <h1 id="calculator-heading" className="heading-lg mt-5">Estimate <span className="accent">your project.</span></h1>
          </div>
          <p className="max-w-md self-end text-[1.02rem] leading-relaxed text-muted lg:col-span-5 lg:justify-self-end">
            An indicative price in seconds. We confirm it with a free on-site measure.
          </p>
        </div>

        <div className="mt-14 grid border border-line bg-white lg:grid-cols-12">
          {/* Inputs */}
          <form className="space-y-10 p-6 sm:p-10 lg:col-span-7 lg:border-r lg:border-line" onSubmit={(e) => e.preventDefault()} noValidate>
            <fieldset>
              <legend className="field-label">1. Project type</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {pricing.projectTypes.map((t) => (
                  <label
                    key={t.id}
                    className={`flex cursor-pointer flex-col border px-4 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                      projectType === t.id ? "border-accent bg-accent/8 shadow-[inset_0_0_0_1px_var(--color-accent)]" : "border-line hover:border-ink"
                    }`}
                  >
                    <input type="radio" name="projectType" value={t.id} checked={projectType === t.id} onChange={() => setProjectType(t.id)} className="sr-only" />
                    <span className="text-[0.92rem] font-medium">{t.label}</span>
                    <span className="mt-0.5 text-[0.78rem] leading-snug text-muted">{t.description}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="field-label">2. Dimensions (metres)</legend>
              <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-3">
                {(
                  [
                    ["width", "Width", width, setWidth, wErr],
                    ["length", projectType === "kitchen" || projectType === "wall" ? "Height / length" : "Length", length, setLength, lErr],
                  ] as const
                ).map(([key, label, value, set, err], i) => (
                  <div key={key} className={i === 1 ? "col-start-3" : ""}>
                    <label htmlFor={`${uid}-${key}`} className="mb-1.5 block text-[0.78rem] text-muted">{label}</label>
                    <div className="relative">
                      <input
                        id={`${uid}-${key}`}
                        inputMode="decimal"
                        autoComplete="off"
                        placeholder="0.0"
                        value={value}
                        onChange={(e) => set(e.target.value.replace(/[^\d.,]/g, ""))}
                        onBlur={() => setTouched((t) => ({ ...t, [key]: true }))}
                        aria-invalid={touched[key] && !!err}
                        aria-describedby={touched[key] && err ? `${uid}-${key}-err` : undefined}
                        className="field pr-10 tabular-nums"
                      />
                      <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[0.85rem] text-muted">m</span>
                    </div>
                    {touched[key] && err && (
                      <p id={`${uid}-${key}-err`} className="field-error">{err}</p>
                    )}
                  </div>
                ))}
                <span className="col-start-2 row-start-1 pt-9 text-muted" aria-hidden="true">×</span>
              </div>
              <p className="mt-4 flex items-baseline justify-between border-t border-line pt-4 text-[0.9rem]" aria-live="polite">
                <span className="text-muted">Total area</span>
                <span className="font-display text-xl tabular-nums">{area ? `${area} m²` : "— m²"}</span>
              </p>
            </fieldset>

            <fieldset>
              <legend className="field-label">3. Complexity</legend>
              <div className="grid gap-2 sm:grid-cols-3">
                {pricing.complexity.map((c) => (
                  <label
                    key={c.id}
                    className={`flex cursor-pointer flex-col border px-4 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                      complexity === c.id ? "border-accent bg-accent/8 shadow-[inset_0_0_0_1px_var(--color-accent)]" : "border-line hover:border-ink"
                    }`}
                  >
                    <input type="radio" name="complexity" value={c.id} checked={complexity === c.id} onChange={() => setComplexity(c.id)} className="sr-only" />
                    <span className="text-[0.92rem] font-medium">{c.label}</span>
                    <span className="mt-0.5 text-[0.78rem] leading-snug text-muted">{c.description}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend className="field-label">4. Additional requirements</legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {pricing.extras.map((x) => {
                  const on = extras.includes(x.id);
                  return (
                    <label
                      key={x.id}
                      className={`flex cursor-pointer items-start gap-3 border px-4 py-3 transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink ${
                        on ? "border-accent bg-accent/8 shadow-[inset_0_0_0_1px_var(--color-accent)]" : "border-line hover:border-ink"
                      }`}
                    >
                      <input type="checkbox" checked={on} onChange={() => toggleExtra(x.id)} className="sr-only" />
                      <span aria-hidden="true" className={`mt-0.5 flex size-4 shrink-0 items-center justify-center border ${on ? "border-ink bg-ink text-white" : "border-stone-200"}`}>
                        {on && <Check className="size-3" />}
                      </span>
                      <span>
                        <span className="block text-[0.92rem] font-medium">{x.label}</span>
                        <span className="mt-0.5 block text-[0.78rem] leading-snug text-muted">{x.description}</span>
                      </span>
                    </label>
                  );
                })}
              </div>
            </fieldset>
          </form>

          {/* Breakdown */}
          <div className="bg-charcoal p-6 text-white sm:p-10 lg:col-span-5">
          <div className="flex flex-col lg:sticky lg:top-28" aria-live="polite">
            <p className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand">Indicative estimate</p>
            {estimate ? (
              <>
                <p className="mt-5 font-display text-[2.1rem] leading-none tabular-nums sm:text-[2.6rem]">
                  {formatCurrency(estimate.low)} <span className="text-white/50">–</span> {formatCurrency(estimate.high)}
                </p>
                <p className="mt-3 text-[0.8rem] text-white/60">{pricing.taxNote} · {typeLabel} · {estimate.area} m²</p>

                <dl className="mt-10 divide-y divide-line-dark border-y border-line-dark text-[0.88rem]">
                  {estimate.lines.map((l) => (
                    <div key={l.label} className="flex items-start justify-between gap-4 py-3.5">
                      <dt>
                        <span className="block">{l.label}</span>
                        <span className="block text-[0.76rem] text-white/50">{l.detail}</span>
                      </dt>
                      <dd className="tabular-nums">{formatCurrency(l.amount)}</dd>
                    </div>
                  ))}
                  {estimate.minimumApplied && (
                    <div className="flex items-start justify-between gap-4 py-3.5 text-white/70">
                      <dt>Minimum job charge applies</dt>
                      <dd className="tabular-nums">{formatCurrency(estimate.total)}</dd>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between gap-4 py-4 text-[1rem] font-medium">
                    <dt>Estimated total</dt>
                    <dd className="tabular-nums">{formatCurrency(estimate.total)}</dd>
                  </div>
                </dl>
              </>
            ) : (
              <div className="mt-5">
                <p className="font-display text-[2.1rem] leading-none text-white/35 sm:text-[2.6rem]">$ —</p>
                <p className="mt-6 max-w-xs text-[0.92rem] leading-relaxed text-white/65">
                  Enter the width and length of the area to see an indicative price and a line-by-line
                  breakdown.
                </p>
              </div>
            )}

            <ul className="mt-8 space-y-1.5 text-[0.76rem] leading-relaxed text-white/50">
              {pricing.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>

            <button
              type="button"
              onClick={requestQuote}
              className="mt-10 inline-flex w-full items-center justify-center gap-2.5 bg-white px-6 py-4 text-[0.92rem] font-medium text-ink transition-colors hover:bg-stone-100"
            >
              Get an Accurate Free Quote
              <ArrowRight className="size-4" />
            </button>
            <p className="mt-3 text-center text-[0.76rem] text-white/50">Your estimate details are added to the quote form.</p>
          </div>
          </div>
        </div>
      </div>
    </section>
  );
}
