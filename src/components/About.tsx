import Image from "next/image";
import { site } from "@/config/site";
import { ButtonLink, IdCard, Medal, Shield } from "./ui";
import planningImg from "../../public/images/placeholder/planning.jpg";

export function About() {
  const c = site.credentials;
  const facts = [
    { label: "Experience", value: `${c.yearsExperience} years on the tools`, Icon: Medal },
    { label: "Licence", value: c.licence, Icon: IdCard },
    { label: "Warranty", value: c.warranty, Icon: Shield },
  ];

  return (
    <section id="about" aria-labelledby="about-heading" className="py-24 sm:py-32">
      {/* Heading row: title left, the promise right */}
      <div className="container-site grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12" data-reveal>
        <div className="lg:col-span-6">
          <p className="eyebrow">About us</p>
          <h2 id="about-heading" className="heading-lg mt-5">
            Tiling with no <span className="accent">shortcuts</span> underneath.
          </h2>
        </div>
        <p className="font-display text-[1.1rem] leading-[1.2] text-ink sm:text-[1.3rem] lg:col-span-6 lg:max-w-md lg:justify-self-end">
          Every tile we lay is fully trowelled. We never spot fix.
        </p>
      </div>

      {/* Image stretches to the height of the copy beside it */}
      <div className="container-site mt-12 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-12">
        <div className="relative aspect-[4/3] overflow-hidden lg:col-span-6 lg:aspect-auto lg:min-h-[28rem]" data-reveal>
          <Image
            src={planningImg}
            alt="Tradesperson reviewing plans and measurements before starting work"
            fill
            placeholder="blur"
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover grayscale-[35%]"
          />
        </div>

        <div className="lg:col-span-6">
          <div className="space-y-4 text-[1rem] leading-relaxed text-graphite" data-reveal>
            <p>
              At <strong className="font-semibold text-ink">{site.name}</strong>, we&rsquo;re a small, dedicated tiling
              team based in Sydney, servicing Sydney and the Greater Sydney region. We work closely with builders and
              homeowners to bring their ideas to life, delivering quality workmanship and premium finishes that stand
              the test of time.
            </p>
            <p>
              We believe great tiling is all about attention to detail, patience and doing things right. We never rush
              a job or cut corners. Instead, we take the time to get every detail right, ensuring every project is
              finished to the highest standard. Your vision deserves nothing less.
            </p>
          </div>

          <ul className="mt-8 grid grid-cols-1 gap-6 border-y border-line py-6 sm:grid-cols-3 sm:gap-6" data-reveal>
            {facts.map(({ label, value, Icon }) => (
              <li key={label} className="flex items-start gap-4 sm:flex-col sm:gap-3">
                <Icon className="size-8 shrink-0 text-sand-dark" />
                <div className="min-w-0">
                  <p className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-muted">{label}</p>
                  <p className="mt-1.5 text-[0.92rem] leading-snug text-ink">{value}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8" data-reveal>
            <ButtonLink href="#contact" variant="text" arrow>
              Talk to us about your project
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
