import Image from "next/image";
import { partners } from "@/content/content";
import { PlaceholderTag } from "./ui";

export function Partners() {
  const hasPlaceholders = partners.some((p) => p.placeholder);
  return (
    <section aria-labelledby="partners-heading" className="py-20 sm:py-24">
      <div className="container-site">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between" data-reveal>
          <div>
            <p className="eyebrow">Companies we work with</p>
            <h2 id="partners-heading" className="mt-4 font-display text-2xl sm:text-3xl">
              The builders, designers and companies we work alongside.
            </h2>
          </div>
          {hasPlaceholders && <PlaceholderTag>Add your genuine partner logos</PlaceholderTag>}
        </div>

        <ul className="mt-12 grid grid-cols-2 border-l border-t border-line sm:grid-cols-4" data-reveal>
          {partners.map((p, i) => {
            const inner = p.logo ? (
              <Image
                src={p.logo}
                alt={p.name}
                width={160}
                height={60}
                className="h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
              />
            ) : (
              <span className={`text-[0.95rem] tracking-wide ${p.placeholder ? "text-muted/70" : "font-medium text-graphite"}`}>
                {p.name}
              </span>
            );
            return (
              <li key={`${p.name}-${i}`} className="flex h-28 items-center justify-center border-b border-r border-line px-6 sm:h-32">
                {p.url ? (
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center">
                    {inner}
                  </a>
                ) : (
                  inner
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
