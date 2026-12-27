import { site } from "@/config/site";
import { ArrowRight, Building, ButtonLink, Medal, Shield, Star } from "./ui";
import { HeroVideo } from "./HeroVideo";

export function Hero() {
  const { credentials, hipages } = site;
  const trust = [
    { Icon: Building, title: "Residential & commercial", text: "Homes, builders and businesses" },
    { Icon: Shield, title: "Licensed & insured", text: credentials.licence },
    { Icon: Medal, title: "High-quality workmanship", text: "Every tile fully trowelled" },
  ];

  return (
    <section id="top" className="relative" aria-labelledby="hero-heading">
      <div className="relative isolate flex min-h-[36rem] flex-col overflow-hidden bg-ink text-white lg:h-[calc(100svh-5rem-6.5rem)] lg:max-h-[52rem] lg:min-h-[34rem]">
        <HeroVideo src="/videos/tiling-hero.mp4" poster="/videos/tiling-hero-poster.jpg" />
        {/* Darken for legibility, with an orange glow from the bottom */}
        <div aria-hidden="true" className="absolute inset-0 bg-black/50" />
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(70%_60%_at_50%_110%,rgb(248_116_28/0.35),transparent_70%)]" />

        <div className="container-site relative z-10 flex flex-1 flex-col items-center justify-center py-16 text-center">
          <p className="eyebrow text-white">Tiling specialists · Sydney</p>
          <h1 id="hero-heading" className="heading-xl mt-6 max-w-5xl lg:text-[min(5rem,9vh)]">
            Professional tiling services across <span className="accent-light">Sydney</span>
          </h1>
          <p className="mt-6 max-w-xl text-[1.02rem] leading-relaxed text-white/80">
            Quality tiling, premium finishes and attention to every detail. We take pride in doing things right, with no shortcuts and no compromises.
          </p>
          <div className="mt-8 grid w-full max-w-md grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:justify-center sm:gap-3">
            <ButtonLink href="#contact" arrow className="max-sm:px-2 max-sm:text-[0.64rem] max-sm:tracking-[0.06em] max-sm:[&>svg]:hidden">
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href="/calculator" variant="outline-light" className="max-sm:px-2 max-sm:text-[0.64rem] max-sm:tracking-[0.06em]">
              Calculate Cost
            </ButtonLink>
          </div>
          <a
            href="#projects"
            className="mt-6 inline-flex items-center gap-2 text-[0.72rem] font-extrabold uppercase tracking-[0.18em] text-white underline decoration-accent decoration-2 underline-offset-[7px] hover:text-accent"
          >
            View Our Projects <ArrowRight className="size-4" />
          </a>
        </div>

        <p className="relative z-10 border-t border-white/15 py-4 text-center text-[0.62rem] font-extrabold uppercase tracking-[0.28em] text-white/70">
          Every tile fully trowelled · Never spot fixed
        </p>
      </div>

      {/* Trust strip */}
      <div className="border-b border-line bg-white">
        <ul className="container-site grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {trust.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 py-5 sm:py-7 lg:pr-6">
              <Icon className="size-9 shrink-0 text-accent-ink" />
              <div className="min-w-0">
                <p className="font-display text-[0.95rem] leading-tight text-ink">{title}</p>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-muted">{text}</p>
              </div>
            </li>
          ))}
          <li className="py-5 sm:py-7">
            {(() => {
              const body = (
                <>
                  <span className="flex shrink-0 gap-0.5 text-accent" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="size-[1.1rem]" />
                    ))}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-[0.95rem] leading-tight text-ink">
                      {hipages.rating.toFixed(1)} on hipages
                    </span>
                    <span className="mt-0.5 block text-[0.8rem] leading-snug text-muted">
                      {hipages.url ? "Read our customer reviews" : "Customer rating"}
                    </span>
                  </span>
                </>
              );
              const label = `Rated ${hipages.rating} out of 5 on hipages`;
              return hipages.url ? (
                <a href={hipages.url} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex items-center gap-4 hover:opacity-80">
                  {body}
                </a>
              ) : (
                <div role="img" aria-label={label} className="flex items-center gap-4">
                  {body}
                </div>
              );
            })()}
          </li>
        </ul>
      </div>
    </section>
  );
}
