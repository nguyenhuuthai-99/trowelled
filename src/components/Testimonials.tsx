import { siGoogle } from "simple-icons";
import { testimonials } from "@/content/content";
import { site } from "@/config/site";
import { BrandIcon, PlaceholderTag, SectionHeader, Star } from "./ui";

function Stars({ rating }: { rating: number | null }) {
  if (rating === null) {
    return (
      <div className="flex items-center gap-2">
        <div className="flex gap-0.5 text-stone-200" aria-hidden="true">
          {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4" filled={false} />)}
        </div>
        <span className="text-[0.72rem] uppercase tracking-[0.14em] text-sand-dark">[Rating]</span>
      </div>
    );
  }
  return (
    <div className="flex gap-0.5 text-sand-dark" role="img" aria-label={`Rated ${rating} out of 5`}>
      {Array.from({ length: 5 }, (_, i) => <Star key={i} className="size-4" filled={i < Math.round(rating)} />)}
    </div>
  );
}

export function Testimonials() {
  const [featured, ...others] = testimonials;
  const g = site.googleReviews;

  return (
    <section id="reviews" aria-labelledby="reviews-heading" className="bg-stone-50 py-24 sm:py-32">
      <div className="container-site">
        <SectionHeader
          eyebrow="Testimonials"
          title={<span id="reviews-heading">What our <span className="accent">clients say.</span></span>}
        />

        {/* Google summary */}
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 border-y border-line py-5" data-reveal>
          <span className="flex items-center gap-2 text-[0.9rem] font-medium">
            <BrandIcon icon={siGoogle} className="size-4" />
            Google reviews
          </span>
          {g.rating !== null && g.count !== null ? (
            <span className="flex items-center gap-3 text-[0.9rem] text-graphite">
              <Stars rating={g.rating} />
              <span><strong className="font-medium text-ink">{g.rating.toFixed(1)}</strong> from {g.count} reviews</span>
            </span>
          ) : (
            <PlaceholderTag>Add your Google rating &amp; review count</PlaceholderTag>
          )}
          {g.url && (
            <a href={g.url} target="_blank" rel="noopener noreferrer" className="ml-auto text-[0.85rem] underline decoration-sand-dark underline-offset-4 hover:decoration-ink">
              Read all reviews on Google
            </a>
          )}
        </div>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {featured && (
            <figure className="lg:col-span-7" data-reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <Stars rating={featured.rating} />
                {featured.placeholder && <PlaceholderTag />}
              </div>
              <blockquote className="mt-8 text-[1.3rem] font-medium leading-[1.4] text-ink sm:text-[1.6rem]">
                &ldquo;{featured.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-8 flex flex-wrap items-center gap-x-3 text-[0.9rem]">
                <span className="font-medium">{featured.name}</span>
                <span className="text-muted">{featured.suburb} · {featured.project}</span>
                {featured.source === "google" && (
                  <span className="flex items-center gap-1.5 text-muted">· <BrandIcon icon={siGoogle} className="size-3.5" /> Google review</span>
                )}
              </figcaption>
            </figure>
          )}

          <div className="divide-y divide-line border-t border-line lg:col-span-5 lg:border-t-0">
            {others.map((t, i) => (
              <figure key={i} className="py-8 first:pt-8 lg:first:pt-0" data-reveal>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <Stars rating={t.rating} />
                  {t.placeholder && <PlaceholderTag />}
                </div>
                <blockquote className="mt-5 text-[1.02rem] leading-relaxed text-graphite">&ldquo;{t.quote}&rdquo;</blockquote>
                <figcaption className="mt-5 flex flex-wrap items-center gap-x-3 text-[0.85rem]">
                  <span className="font-medium">{t.name}</span>
                  <span className="text-muted">{t.suburb} · {t.project}</span>
                  {t.source === "google" && (
                    <span className="flex items-center gap-1.5 text-muted">· <BrandIcon icon={siGoogle} className="size-3" /> Google</span>
                  )}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
