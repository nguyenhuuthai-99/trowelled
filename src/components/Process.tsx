import { processSteps } from "@/content/content";
import { ButtonLink, SectionHeader } from "./ui";

export function Process() {
  return (
    <section id="process" aria-labelledby="process-heading" className="dark-section py-24 sm:py-32">
      <div className="container-site">
        <SectionHeader
          dark
          align="split"
          eyebrow="Our process"
          title={<span id="process-heading">Six steps. <span className="accent">No surprises.</span></span>}
          intro="From first call to final clean."
        />

        <ol className="relative mt-20 grid gap-0 lg:grid-cols-6 lg:gap-6">
          {/* Timeline rule (desktop) */}
          <span aria-hidden="true" className="absolute left-0 right-0 top-[0.6rem] hidden h-px bg-line-dark lg:block" />
          {processSteps.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[2.5rem_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0"
              data-reveal
              style={{ ["--reveal-delay" as string]: `${i * 80}ms` }}
            >
              {/* Timeline rule (mobile) */}
              {i < processSteps.length - 1 && (
                <span aria-hidden="true" className="absolute bottom-0 left-[0.6rem] top-6 w-px bg-line-dark lg:hidden" />
              )}
              <span aria-hidden="true" className="relative z-10 mt-0.5 block size-[1.2rem] border border-sand bg-ink lg:mt-0">
                <span className="absolute inset-[4px] bg-sand" />
              </span>
              <div className="lg:mt-8">
                <p className="text-[0.68rem] font-extrabold uppercase tracking-[0.22em] text-sand">Step {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-3 font-display text-[1rem] leading-tight lg:text-[0.85rem] xl:text-[0.95rem]">{step.title}</h3>
                <p className="mt-3 text-[0.92rem] leading-relaxed text-stone-200/70">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-20 flex flex-col gap-6 border-t border-line-dark pt-10 sm:flex-row sm:items-center sm:justify-between" data-reveal>
          <p className="font-display text-lg sm:text-xl">Step one takes about two minutes.</p>
          <ButtonLink href="#contact" arrow>
            Get a Free Quote
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
