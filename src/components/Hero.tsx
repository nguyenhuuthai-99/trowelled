import Image from "next/image";
import { site } from "@/config/site";
import { ArrowRight, Building, ButtonLink, Medal, Shield, Star } from "./ui";
import mainImg from "../../public/images/placeholder/hero-stone-bath.jpg";
import sideImgA from "../../public/images/placeholder/marble-vanity.jpg";
import sideImgB from "../../public/images/placeholder/kitchen-island.jpg";

export function Hero() {
  const { credentials, hipages } = site;
  const trust = [
    { Icon: Building, title: "Residential & commercial", text: "Homes, builders and businesses" },
    { Icon: Shield, title: "Licensed & insured", text: credentials.licence },
    { Icon: Medal, title: "High-quality workmanship", text: "Every tile fully trowelled" },
  ];

  return (
    <section id="top" className="relative bg-white" aria-labelledby="hero-heading">
      <div className="lg:grid lg:h-[calc(100svh-5rem)] lg:max-h-[50rem] lg:min-h-[30rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
        {/* Copy — aligned with the site container, image bleeds to the right edge */}
        <div className="container-site flex flex-col justify-center pb-10 pt-8 sm:pt-12 lg:max-w-none lg:py-[5vh] lg:pl-[max(3rem,calc((100vw-82rem)/2+3rem))] lg:pr-12">
          <p className="eyebrow">
            Tiling specialists
          </p>
          <h1 id="hero-heading" className="heading-xl mt-5 lg:mt-[3vh] lg:text-[min(3.9rem,7.5vh)]">
            Professional Tiling Services Across Sydney
          </h1>
          <p className="mt-5 max-w-md text-[1.05rem] leading-relaxed text-muted lg:mt-[3vh]">
            Quality tiling, premium finishes and attention to every detail. We take pride in doing things right, with no shortcuts and no compromises.
          </p>
          <div className="mt-7 grid grid-cols-2 gap-2.5 sm:flex sm:gap-3 lg:mt-[4vh]">
            <ButtonLink href="#contact" arrow className="max-sm:px-3 max-sm:[&>svg]:hidden">
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href="/calculator" variant="outline" className="max-sm:px-3">
              Calculate Cost
            </ButtonLink>
          </div>
          <a href="#projects" className="mt-5 inline-flex items-center gap-2 self-start text-[0.9rem] font-medium underline decoration-sand-dark underline-offset-[6px] sm:hidden">
            View Our Projects <ArrowRight className="size-4" />
          </a>
          {/* <p className="mt-5 text-[0.8rem] text-muted lg:mt-[2.5vh]">
            Free quotes · Itemised pricing · {credentials.warranty}
          </p> */}
        </div>

        {/* Project mosaic: three photos separated by white "grout" lines */}
        <div className="relative grid aspect-[16/10] grid-cols-3 grid-rows-2 gap-1.5 bg-white sm:aspect-[2/1] lg:aspect-auto lg:h-full">
          <div className="relative col-span-2 row-span-2 overflow-hidden">
            <Image
              src={mainImg}
              alt="Freestanding stone bath in front of a textured feature wall, with large-format stone-look tiles and a pebble surround"
              fill
              preload
              fetchPriority="high"
              placeholder="blur"
              sizes="(min-width: 1024px) 40vw, 67vw"
              className="object-cover object-[48%_85%]"
            />
          </div>
          {[
            { src: sideImgA, alt: "Marble-look wall tiles behind a double vanity with round brass mirrors" },
            { src: sideImgB, alt: "Kitchen with a mosaic tile splashback, white benchtop and timber stools" },
          ].map((img) => (
            <div key={img.alt} className="relative overflow-hidden">
              <Image
                src={img.src}
                alt={img.alt}
                fill
                loading="eager"
                placeholder="blur"
                sizes="(min-width: 1024px) 20vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}

          <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6 lg:bottom-8 lg:left-8">
            <ButtonLink href="#projects" variant="light" arrow className="px-5! py-3! shadow-[0_8px_24px_rgba(0,0,0,0.18)] sm:px-6! sm:py-3.5!">
              View Our Projects
            </ButtonLink>
          </div>
        </div>
      </div>

      {/* Trust strip */}
      <div className="border-y border-line bg-stone-50">
        <ul className="container-site grid grid-cols-1 divide-y divide-line sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
          {trust.map(({ Icon, title, text }) => (
            <li key={title} className="flex items-center gap-4 py-5 sm:py-7 lg:pr-6">
              <Icon className="size-9 shrink-0 text-sand-dark" />
              <div className="min-w-0">
                <p className="font-display text-lg leading-tight text-ink">{title}</p>
                <p className="mt-0.5 text-[0.8rem] leading-snug text-muted">{text}</p>
              </div>
            </li>
          ))}
          <li className="py-5 sm:py-7">
            {(() => {
              const body = (
                <>
                  <span className="flex shrink-0 gap-0.5 text-sand-dark" aria-hidden="true">
                    {Array.from({ length: 5 }, (_, i) => (
                      <Star key={i} className="size-[1.1rem]" />
                    ))}
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-lg leading-tight text-ink">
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
