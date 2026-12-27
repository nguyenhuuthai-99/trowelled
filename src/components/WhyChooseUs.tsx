import Image from "next/image";
import { whyChooseUs } from "@/content/content";
import { site } from "@/config/site";
import { ButtonLink, Shield } from "./ui";
import img from "../../public/images/placeholder/dark-bathroom.jpg";

export function WhyChooseUs() {
  return (
    <section aria-labelledby="why-heading" className="border-t border-line">
      <div className="lg:grid lg:grid-cols-2">
        <div className="relative aspect-[4/3] lg:aspect-auto lg:min-h-full">
          <Image
            src={img}
            alt="Bathroom with large-format charcoal wall and floor tiles and a freestanding bath"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          {/* Credential callout: replace placeholder values in src/config/site.ts */}
          <div className="absolute bottom-0 left-0 hidden max-w-sm bg-white p-8 sm:block">
            <Shield className="size-7 text-sand-dark" />
            <p className="mt-4 font-display text-lg leading-tight">Licensed and insured.</p>
            <p className="mt-2 text-[0.85rem] text-muted">
              {site.credentials.licence} · {site.credentials.warranty}
            </p>
          </div>
        </div>

        <div className="container-site py-24 sm:py-32 lg:max-w-none lg:pl-20 lg:pr-[max(3rem,calc((100vw-82rem)/2+3rem))]">
          <div data-reveal>
            <p className="eyebrow">Why choose us</p>
            <h2 id="why-heading" className="heading-lg mt-5 lg:text-[2.3rem] xl:text-[2.8rem]">
              Built properly, <span className="accent">underneath and on top.</span>
            </h2>
          </div>
          <dl className="mt-14 divide-y divide-line border-t border-line">
            {whyChooseUs.map((item, i) => (
              <div key={item.title} className="grid grid-cols-[2.5rem_1fr] gap-x-4 gap-y-2 py-7 sm:grid-cols-[3rem_12rem_1fr] sm:gap-x-6 lg:grid-cols-[3rem_1fr] xl:grid-cols-[3rem_11rem_1fr]" data-reveal>
                <span className="row-span-2 pt-1.5 text-[0.75rem] tabular-nums text-sand-dark sm:row-span-1 lg:row-span-2 xl:row-span-1" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <dt className="font-display text-[1.02rem] leading-tight">{item.title}</dt>
                <dd className="col-start-2 text-[0.95rem] leading-relaxed text-muted sm:col-start-3 lg:col-start-2 xl:col-start-3">{item.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-12" data-reveal>
            <ButtonLink href="#contact" arrow>
              Get a Free Quote
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
