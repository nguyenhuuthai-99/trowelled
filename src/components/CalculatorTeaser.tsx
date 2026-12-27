import { pricing } from "@/config/pricing";
import { ButtonLink } from "./ui";

/** Short home-page band pointing to the full calculator page. */
export function CalculatorTeaser() {
  return (
    <section aria-labelledby="calc-teaser-heading" className="dark-section py-16 sm:py-20">
      <div className="container-site flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between" data-reveal>
        <div className="max-w-xl">
          <p className="eyebrow text-white">Cost calculator</p>
          <h2 id="calc-teaser-heading" className="mt-4 font-display text-2xl sm:text-3xl">
            What will your project <span className="accent">cost?</span>
          </h2>
          <p className="mt-3 text-[0.98rem] text-white/70">
            {pricing.projectTypes.length} project types, size and extras. An indicative price in seconds.
          </p>
        </div>
        <ButtonLink href="/calculator" arrow>
          Open the cost calculator
        </ButtonLink>
      </div>
    </section>
  );
}
