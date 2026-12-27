"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { nav, site, telHref } from "@/config/site";
import { ButtonLink, Close, Logo, Menu, Phone } from "./ui";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock page scroll and close on Escape / desktop resize while the menu is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const mq = window.matchMedia("(min-width: 1024px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <header
      className={`sticky top-0 z-40 bg-ink text-white transition-[border-color,box-shadow] ${
        scrolled || open ? "border-b border-line-dark" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <div className="container-site flex h-[4.5rem] items-center justify-between gap-6 lg:h-20">
        <Link href="/" aria-label={`${site.name} home`} onClick={close} className="min-w-0">
          <Logo name={site.name} light />
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-6 whitespace-nowrap text-[0.72rem] font-bold uppercase tracking-[0.16em] text-white/75 xl:gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="py-2 transition-colors hover:text-accent">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex shrink-0 items-center gap-2 sm:gap-5">
          <a
            href={telHref}
            className="hidden items-center gap-2 whitespace-nowrap text-[0.88rem] font-bold text-white 2xl:flex"
          >
            <Phone className="size-4" />
            {site.phone.display}
          </a>
          <a
            href={telHref}
            aria-label={`Call ${site.phone.display}`}
            className="flex size-11 items-center justify-center text-white 2xl:hidden"
          >
            <Phone className="size-5" />
          </a>
          <span className="hidden sm:block">
            <ButtonLink href="#contact" className="px-5! py-3!">
              Get a Free Quote
            </ButtonLink>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className="-mr-2 flex size-11 items-center justify-center lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <Close className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-40 overflow-y-auto bg-ink text-white lg:hidden"
      >
        <nav aria-label="Mobile" className="container-site flex min-h-full flex-col pb-10 pt-4">
          <ul className="divide-y divide-line-dark border-b border-line-dark">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={close}
                  className="flex items-center justify-between py-5 font-display text-2xl text-white hover:text-accent"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 pt-10">
            <ButtonLink href="#contact" onClick={close} arrow>
              Get a Free Quote
            </ButtonLink>
            <ButtonLink href={telHref} variant="outline-light">
              <Phone className="size-4" /> Call {site.phone.display}
            </ButtonLink>
          </div>
        </nav>
      </div>
    </header>
  );
}
