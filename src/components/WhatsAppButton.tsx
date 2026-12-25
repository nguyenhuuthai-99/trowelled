import { siWhatsapp } from "simple-icons";
import { whatsappHref } from "@/config/site";
import { BrandIcon } from "./ui";

/**
 * Floating WhatsApp button. It jumps, wiggles and pulses constantly, and holds
 * still on hover so it's easy to click. All motion is switched off for
 * visitors who prefer reduced motion (motion-safe:).
 */
export function WhatsAppButton() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp (opens in a new tab)"
      className="group fixed bottom-5 right-5 z-30 flex size-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-[0_6px_20px_rgba(0,0,0,0.18)] origin-bottom motion-safe:animate-wa-jump hover:[animation-play-state:paused] focus-visible:[animation-play-state:paused] focus-visible:outline-offset-4 sm:bottom-7 sm:right-7 sm:size-[3.75rem] print:hidden"
    >
      <span aria-hidden="true" className="absolute inset-0 rounded-full bg-whatsapp motion-safe:animate-wa-ring" />
      <span className="relative motion-safe:animate-wa-wiggle group-hover:[animation-play-state:paused]">
        <BrandIcon icon={siWhatsapp} className="size-7" />
      </span>
      <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap bg-ink px-3 py-1.5 text-[0.8rem] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100 md:block">
        Chat on WhatsApp
      </span>
    </a>
  );
}
