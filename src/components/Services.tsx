import Image from "next/image";
import { services } from "@/content/content";
import { ArrowRight, ButtonLink, SectionHeader } from "./ui";

export function Services() {
  const featured = services.filter((s) => s.image);
  const rest = services.filter((s) => !s.image);

  return (
    <section id="services" aria-labelledby="services-heading" className="border-t border-line bg-stone-50 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeader
          align="split"
          eyebrow="Our services"
          title={<span id="services-heading">Every surface, <span className="accent">fully trowelled.</span></span>}
          intro="One splashback or a full renovation: same method, same standard."
        />

        {/* Featured services with photography */}
        <div className="mt-16 grid gap-12 md:grid-cols-3 md:gap-8">
          {featured.map((s, i) => (
            <article key={s.id} data-reveal style={{ ["--reveal-delay" as string]: `${i * 90}ms` }}>
              <div className="group relative aspect-[4/3] overflow-hidden bg-stone-200 md:aspect-[4/5]">
                <Image
                  src={s.image!.src}
                  alt={s.image!.alt}
                  fill
                  sizes="(min-width: 768px) 30vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <p className="mt-6 text-[0.75rem] tabular-nums text-sand-dark">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-2 font-display text-[1.2rem] leading-tight">{s.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{s.summary}</p>
              <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-1 text-[0.82rem] text-graphite">
                {s.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span className="size-1 bg-sand-dark" aria-hidden="true" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Remaining services as a ruled index */}
        <div className="mt-20 border-t border-ink">
          {rest.map((s, i) => (
            <article
              key={s.id}
              className="group grid gap-3 border-b border-line py-8 md:grid-cols-12 md:items-baseline md:gap-8"
              data-reveal
            >
              <p className="text-[0.75rem] tabular-nums text-sand-dark md:col-span-1">
                {String(featured.length + i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-[1.1rem] leading-tight md:col-span-4">{s.title}</h3>
              <p className="text-[0.95rem] leading-relaxed text-muted md:col-span-5">{s.summary}</p>
              <a
                href="#contact"
                className="flex items-center gap-2 text-[0.85rem] font-medium text-ink md:col-span-2 md:justify-self-end"
                aria-label={`Get a quote for ${s.title.toLowerCase()}`}
              >
                Get a quote
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </a>
            </article>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between" data-reveal>
          <p className="max-w-lg text-[0.95rem] text-muted">
            Not sure what you need? Send us a photo.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" arrow>
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href="/calculator" variant="outline">
              Estimate your cost
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
