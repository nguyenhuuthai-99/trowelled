import { site, mailHref, telHref, whatsappHref } from "@/config/site";
import { ContactForm } from "./ContactForm";
import { Clock, Mail, Phone, Pin } from "./ui";

export function Contact() {
  const steps = [
    "We reply to confirm the details and ask any questions.",
    "We arrange a time to measure and inspect on site.",
    "You receive a written, itemised quote.",
  ];
  return (
    <section id="contact" aria-labelledby="contact-heading" className="py-24 sm:py-32">
      <div className="container-site grid gap-14 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5" data-reveal>
          <p className="eyebrow">Get a free quote</p>
          <h2 id="contact-heading" className="heading-lg mt-5">Tell us about <span className="accent">your project.</span></h2>
          <p className="mt-6 max-w-md text-[1.02rem] leading-relaxed text-muted">
            Free and no obligation.
          </p>

          <ol className="mt-12 space-y-5 border-l border-line pl-6">
            {steps.map((s, i) => (
              <li key={s} className="text-[0.95rem] leading-relaxed text-graphite">
                <span className="mr-3 text-[0.75rem] tabular-nums text-sand-dark">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>

          <dl className="mt-14 divide-y divide-line border-y border-line text-[0.95rem]">
            <div className="flex items-center gap-4 py-5">
              <dt><Phone className="size-5 text-sand-dark" /><span className="sr-only">Phone</span></dt>
              <dd><a href={telHref} className="font-display text-xl hover:underline">{site.phone.display}</a></dd>
            </div>
            <div className="flex items-center gap-4 py-5">
              <dt><Mail className="size-5 text-sand-dark" /><span className="sr-only">Email</span></dt>
              <dd><a href={mailHref} className="break-all hover:underline">{site.email}</a></dd>
            </div>
            <div className="flex items-start gap-4 py-5">
              <dt><Pin className="size-5 text-sand-dark" /><span className="sr-only">Service areas</span></dt>
              <dd className="text-graphite">{site.serviceAreas.join(", ")}</dd>
            </div>
            <div className="flex items-start gap-4 py-5">
              <dt><Clock className="size-5 text-sand-dark" /><span className="sr-only">Hours</span></dt>
              <dd className="text-graphite">
                {site.hours.map((h) => (
                  <span key={h.days} className="block">{h.days}: {h.time}</span>
                ))}
              </dd>
            </div>
          </dl>
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block text-[0.9rem] underline decoration-sand-dark underline-offset-[6px] hover:decoration-ink">
            Or message us on WhatsApp
          </a>
        </div>

        <div className="lg:col-span-7" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
