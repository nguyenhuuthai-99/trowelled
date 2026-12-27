"use client";

import Image from "next/image";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { beforeAfter, gallery, type GalleryCategory } from "@/content/content";
import { ButtonLink, ChevronLeft, ChevronRight, Close, PlaceholderTag } from "./ui";

const filters: ("All" | GalleryCategory)[] = ["All", ...Array.from(new Set(gallery.map((g) => g.category)))];

export function Gallery() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [active, setActive] = useState<number | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const items = filter === "All" ? gallery : gallery.filter((g) => g.category === filter);
  const hasPlaceholders = gallery.some((g) => g.placeholder);

  const open = (i: number) => {
    setActive(i);
    dialogRef.current?.showModal();
  };
  const close = () => dialogRef.current?.close();
  const step = useCallback(
    (dir: 1 | -1) => setActive((i) => (i === null ? i : (i + dir + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const onClose = () => setActive(null);
    d.addEventListener("keydown", onKey);
    d.addEventListener("close", onClose);
    return () => {
      d.removeEventListener("keydown", onKey);
      d.removeEventListener("close", onClose);
    };
  }, [step]);

  const current = active !== null ? items[active] : null;

  return (
    <section id="projects" aria-labelledby="projects-heading" className="border-t border-line py-24 sm:py-32">
      <div className="container-site">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end" data-reveal>
          <div className="lg:col-span-7">
            <p className="eyebrow">Project gallery</p>
            <h2 id="projects-heading" className="heading-lg mt-5">Recent <span className="accent">work.</span></h2>
            {hasPlaceholders && (
              <p className="mt-5">
                <PlaceholderTag>Sample photos — replace with your completed projects</PlaceholderTag>
              </p>
            )}
          </div>
          <div className="min-w-0 lg:col-span-5 lg:justify-self-end" role="group" aria-label="Filter projects">
            <div className="-mx-5 flex gap-1 overflow-x-auto px-5 sm:mx-0 sm:px-0">
              {filters.map((f) => (
                <button
                  key={f}
                  type="button"
                  aria-pressed={filter === f}
                  onClick={() => setFilter(f)}
                  className={`shrink-0 border px-4 py-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.14em] transition-colors ${
                    filter === f ? "border-ink bg-ink text-white" : "border-line text-graphite hover:border-ink"
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>
        </div>

        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3 lg:gap-5">
          {items.map((g, i) => (
            <li key={g.src} className="mb-4 break-inside-avoid lg:mb-5">
              <button
                type="button"
                onClick={() => open(i)}
                className="group relative block w-full overflow-hidden bg-stone-100 text-left"
                aria-label={`View larger: ${g.title}, ${g.location}`}
              >
                <Image
                  src={g.src}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                  className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/55 to-transparent p-5 pt-16 text-white">
                  <span>
                    <span className="block font-display text-[0.95rem] leading-tight">{g.title}</span>
                    <span className="mt-1 block text-[0.78rem] text-white/75">{g.category} · {g.location}</span>
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {beforeAfter && (
          <div className="mt-20 grid gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-12" data-reveal>
            <div className="lg:col-span-4">
              <p className="eyebrow">Before &amp; after</p>
              <h3 className="mt-4 font-display text-xl leading-tight sm:text-2xl">{beforeAfter.title}</h3>
              <p className="mt-2 text-[0.9rem] text-muted">{beforeAfter.location}</p>
              {beforeAfter.placeholder && (
                <p className="mt-5"><PlaceholderTag>Demo pair — use photos of the same room</PlaceholderTag></p>
              )}
              <p className="mt-6 text-[0.95rem] leading-relaxed text-muted">
                Drag the handle to compare the room before and after we finished the work.
              </p>
              <ButtonLink href="#contact" variant="text" arrow className="mt-8">
                Start your transformation
              </ButtonLink>
            </div>
            <div className="lg:col-span-8">
              <BeforeAfterSlider before={beforeAfter.before} after={beforeAfter.after} />
            </div>
          </div>
        )}

        <div className="mt-16 flex justify-center" data-reveal>
          <ButtonLink href="#contact" arrow>
            Get a Free Quote
          </ButtonLink>
        </div>
      </div>

      <dialog
        ref={dialogRef}
        aria-label={current ? current.title : "Project image"}
        className="m-0 h-full max-h-none w-full max-w-none bg-ink p-0 text-white backdrop:bg-ink/80"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        {current && (
          <div className="flex h-full flex-col" onClick={(e) => e.target === e.currentTarget && close()}>
            <div className="flex items-center justify-between px-5 py-4 sm:px-8">
              <p className="text-[0.85rem] text-white/75">
                <span className="font-medium text-white">{current.title}</span> · {current.location}
                <span className="ml-3 tabular-nums">{(active ?? 0) + 1} / {items.length}</span>
              </p>
              <button type="button" onClick={close} className="flex size-11 items-center justify-center" aria-label="Close" autoFocus>
                <Close className="size-6" />
              </button>
            </div>
            <div className="relative flex-1" onClick={(e) => e.target === e.currentTarget && close()}>
              <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain p-4 sm:p-10" />
            </div>
            <div className="flex justify-center gap-2 pb-6">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="flex size-12 items-center justify-center border border-white/30 hover:border-white">
                <ChevronLeft className="size-5" />
              </button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="flex size-12 items-center justify-center border border-white/30 hover:border-white">
                <ChevronRight className="size-5" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}

function BeforeAfterSlider({
  before,
  after,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
}) {
  const [pos, setPos] = useState(50);
  const id = useId();
  return (
    <div className="relative aspect-[4/3] select-none overflow-hidden bg-stone-100">
      <Image src={after.src} alt={after.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}>
        <Image src={before.src} alt={before.alt} fill sizes="(min-width: 1024px) 60vw, 100vw" className="object-cover" />
      </div>
      <span className="pointer-events-none absolute left-4 top-4 bg-white px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.16em]">Before</span>
      <span className="pointer-events-none absolute right-4 top-4 bg-ink px-3 py-1 text-[0.72rem] font-medium uppercase tracking-[0.16em] text-white">After</span>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 flex size-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-white bg-ink/70 text-white">
          <ChevronLeft className="size-4" />
          <ChevronRight className="size-4" />
        </span>
      </div>
      <label htmlFor={id} className="sr-only">Compare before and after</label>
      <input
        id={id}
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-valuetext={`${pos}% before image shown`}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
