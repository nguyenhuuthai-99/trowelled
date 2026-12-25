import Image from "next/image";
import { brands } from "@/content/content";
import { PlaceholderTag } from "./ui";

export function Brands() {
  const hasPlaceholders = brands.some((b) => b.items.some((i) => i.placeholder));
  return (
    <section aria-labelledby="brands-heading" className="py-24 sm:py-28">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4" data-reveal>
          <p className="eyebrow">Brands we use</p>
          <h2 id="brands-heading" className="mt-4 font-display text-2xl leading-tight sm:text-3xl">
            Proven products, used to spec.
          </h2>
          <p className="mt-5 text-[0.95rem] leading-relaxed text-muted">
            What&rsquo;s under the tile matters as much as the tile.
          </p>
          {hasPlaceholders && <PlaceholderTag className="mt-6">Add the brands you genuinely use</PlaceholderTag>}
        </div>

        <div className="lg:col-span-8 lg:col-start-5">
          <dl className="grid grid-cols-2 border-t border-ink md:grid-cols-4" data-reveal>
            {brands.map((group) => (
              <div key={group.category} className="border-b border-line py-6 pr-4 md:border-b-0 md:border-r md:px-6 md:first:pl-0 md:last:border-r-0">
                <dt className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-sand-dark">{group.category}</dt>
                {group.items.map((item, i) => (
                  <dd key={`${item.name}-${i}`} className="mt-5 flex h-10 items-center">
                    {item.logo ? (
                      <Image src={item.logo} alt={item.name} width={140} height={40} className="h-8 w-auto object-contain grayscale" />
                    ) : (
                      <span className={item.placeholder ? "text-[0.92rem] text-muted/70" : "text-[1.05rem] font-medium text-ink"}>
                        {item.name}
                      </span>
                    )}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
