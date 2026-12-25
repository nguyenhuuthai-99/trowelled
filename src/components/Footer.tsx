import Link from "next/link";
import { siFacebook, siGoogle, siHouzz, siInstagram, type SimpleIcon } from "simple-icons";
import { nav, site, mailHref, telHref } from "@/config/site";
import { services } from "@/content/content";
import { BrandIcon, ButtonLink, Logo } from "./ui";

async function Year() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const socials = (
    [
      ["Instagram", site.social.instagram, siInstagram],
      ["Facebook", site.social.facebook, siFacebook],
      ["Google", site.social.google, siGoogle],
      ["Houzz", site.social.houzz, siHouzz],
    ] as [string, string | null, SimpleIcon][]
  ).filter(([, url]) => url);

  return (
    <footer className="bg-ink text-white">
      {/* Closing CTA */}
      <div className="border-b border-line-dark">
        <div className="container-site flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow text-stone-200/60 before:bg-sand">Ready when you are</p>
            <h2 className="heading-lg mt-5">Let&rsquo;s talk about your project.</h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="#contact" variant="light" arrow>Get a Free Quote</ButtonLink>
            <ButtonLink href={telHref} variant="outline-light">Call {site.phone.display}</ButtonLink>
          </div>
        </div>
      </div>

      <div className="container-site grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
        <div className="sm:col-span-2 lg:col-span-3">
          <Logo name={site.name} light />
          <p className="mt-6 max-w-xs text-[0.9rem] leading-relaxed text-stone-200/65">{site.description}</p>
          {socials.length > 0 ? (
            <ul className="mt-8 flex gap-3">
              {socials.map(([label, url, icon]) => (
                <li key={label}>
                  <a href={url!} target="_blank" rel="noopener noreferrer" aria-label={label} className="flex size-10 items-center justify-center border border-line-dark text-stone-200/80 transition-colors hover:border-white hover:text-white">
                    <BrandIcon icon={icon} className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-8 text-[0.78rem] text-stone-200/40">[Add social media links in src/config/site.ts]</p>
          )}
        </div>

        <nav aria-label="Services" className="lg:col-span-2">
          <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand">Services</h3>
          <ul className="mt-5 space-y-2.5 text-[0.9rem] text-stone-200/75">
            {services.map((s) => (
              <li key={s.id}><Link href="/#services" className="hover:text-white">{s.title}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand">Navigate</h3>
          <ul className="mt-5 space-y-2.5 text-[0.9rem] text-stone-200/75">
            {nav.map((n) => (
              <li key={n.href}><a href={n.href} className="hover:text-white">{n.label}</a></li>
            ))}
          </ul>
        </nav>

        <div className="lg:col-span-3">
          <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand">Contact</h3>
          <ul className="mt-5 space-y-2.5 text-[0.9rem] text-stone-200/75">
            <li><a href={telHref} className="hover:text-white">{site.phone.display}</a></li>
            <li><a href={mailHref} className="[overflow-wrap:anywhere] hover:text-white">{site.email}</a></li>
            {site.address && (
              <li>
                {site.address.street}, {site.address.suburb} {site.address.region} {site.address.postcode}
              </li>
            )}
            {site.hours.map((h) => (
              <li key={h.days} className="text-stone-200/55">{h.days}: {h.time}</li>
            ))}
          </ul>
        </div>

        <div className="lg:col-span-2">
          <h3 className="text-[0.72rem] font-medium uppercase tracking-[0.2em] text-sand">Service areas</h3>
          <ul className="mt-5 space-y-2.5 text-[0.9rem] text-stone-200/75">
            {site.serviceAreas.map((a) => <li key={a}>{a}</li>)}
          </ul>
        </div>
      </div>

      <div className="border-t border-line-dark">
        <div className="container-site flex flex-col gap-2 pb-24 pt-6 text-[0.78rem] text-stone-200/45 sm:flex-row sm:justify-between sm:pb-6 sm:pr-24">
          <p>© <Year /> {site.name}. All rights reserved.</p>
          <p>{site.credentials.abn} · {site.credentials.licence}</p>
        </div>
      </div>
    </footer>
  );
}
