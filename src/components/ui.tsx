import Image from "next/image";
import type { ComponentProps, ReactNode } from "react";
import logoMark from "../../public/brand/logo-mark.png";
import logoFullLight from "../../public/brand/logo-full-light.png";
import logoMarkLight from "../../public/brand/logo-mark-light.png";
import type { SimpleIcon } from "simple-icons";

type Variant = "primary" | "outline" | "light" | "outline-light" | "text";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-ink hover:bg-white hover:border-ink border border-accent",
  outline: "border border-ink text-ink hover:bg-ink hover:text-white",
  light: "bg-white text-ink hover:bg-accent hover:border-accent border border-white",
  "outline-light": "border border-white/50 text-white hover:border-white hover:bg-white hover:text-ink",
  text: "whitespace-normal! text-left text-ink underline decoration-accent decoration-2 underline-offset-[6px] hover:decoration-ink px-0! py-0!",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return [
    "inline-flex items-center justify-center gap-2.5 whitespace-nowrap px-6 py-3.5 text-[0.78rem] font-extrabold uppercase tracking-[0.12em] transition-colors duration-200",
    variants[variant],
    extra,
  ].join(" ");
}

export function ButtonLink({
  variant = "primary",
  className = "",
  children,
  arrow = false,
  ...props
}: ComponentProps<"a"> & { variant?: Variant; arrow?: boolean }) {
  return (
    <a className={buttonClass(variant, className)} {...props}>
      {children}
      {arrow && <ArrowRight className="size-4" />}
    </a>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  dark = false,
  className = "",
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "split";
  dark?: boolean;
  className?: string;
}) {
  const eyebrowCls = dark ? "eyebrow text-white" : "eyebrow";
  if (align === "split") {
    return (
      <div className={`grid gap-6 lg:grid-cols-12 lg:gap-12 ${className}`} data-reveal>
        <div className="lg:col-span-7">
          <p className={eyebrowCls}>{eyebrow}</p>
          <h2 className="heading-lg mt-5">{title}</h2>
        </div>
        {intro && (
          <p className={`max-w-md self-end text-[1.02rem] leading-relaxed lg:col-span-5 lg:justify-self-end ${dark ? "text-stone-200/75" : "text-muted"}`}>
            {intro}
          </p>
        )}
      </div>
    );
  }
  return (
    <div className={`max-w-2xl ${className}`} data-reveal>
      <p className={eyebrowCls}>{eyebrow}</p>
      <h2 className="heading-lg mt-5">{title}</h2>
      {intro && (
        <p className={`mt-6 text-[1.02rem] leading-relaxed ${dark ? "text-stone-200/75" : "text-muted"}`}>{intro}</p>
      )}
    </div>
  );
}

export function PlaceholderTag({ children = "Placeholder", className = "" }: { children?: ReactNode; className?: string }) {
  return <span className={`placeholder-tag ${className}`}>{children}</span>;
}

/* ---------- Logo ---------- */

/** Brand logo, generated from src/app/logo.png (see public/brand/). */
export function Logo({
  name,
  light = false,
  variant = "mark",
  className = "",
}: {
  name: string;
  light?: boolean;
  variant?: "mark" | "full";
  className?: string;
}) {
  if (light && variant === "mark") {
    return <Image src={logoMarkLight} alt={name} preload className={`h-11 w-auto sm:h-12 lg:h-[3.25rem] ${className}`} sizes="6rem" />;
  }
  return light ? (
    <Image src={logoFullLight} alt={name} className={`h-auto w-44 sm:w-52 ${className}`} sizes="13rem" />
  ) : (
    <Image src={logoMark} alt={name} preload className={`h-11 w-auto sm:h-12 lg:h-[3.25rem] ${className}`} sizes="6rem" />
  );
}

/* ---------- Icons (stroke icons drawn for this site) ---------- */

type IconProps = { className?: string };
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.5,
  strokeLinecap: "square" as const,
  "aria-hidden": true,
};

export const ArrowRight = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const Phone = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A16 16 0 0 1 4 5a1 1 0 0 1 1-1" />
  </svg>
);
export const Mail = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M3 5.5h18v13H3z" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);
export const Pin = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} strokeLinejoin="round">
    <path d="M12 21s7-6.2 7-11.5a7 7 0 1 0-14 0C5 14.8 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </svg>
);
export const Clock = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const Check = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </svg>
);
export const Close = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);
export const Menu = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M3 8h18M3 16h18" />
  </svg>
);
export const Upload = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M12 16V4M7 9l5-5 5 5M4 15v5h16v-5" />
  </svg>
);
export const Shield = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} strokeLinejoin="round">
    <path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </svg>
);
export const Medal = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} strokeLinejoin="round">
    <path d="M8 3h8l-2 6h-4z" />
    <circle cx="12" cy="15" r="5.5" />
    <path d="m12 12.5.8 1.7 1.8.2-1.3 1.2.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.2 1.8-.2z" />
  </svg>
);
export const Building = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke} strokeLinejoin="round">
    <path d="M3 21h18M4.5 21V11l5-4 5 4v10M14.5 21V4h5v17" />
    <path d="M8 21v-4h3v4M16.5 8h1M16.5 11.5h1M16.5 15h1" />
  </svg>
);
export const IdCard = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="M3 5.5h18v13H3z" />
    <circle cx="8.5" cy="11" r="2" />
    <path d="M5.5 16c.6-1.4 1.6-2 3-2s2.4.6 3 2M14 10h4M14 13.5h4" />
  </svg>
);
export const Star = ({ className, filled = true }: IconProps & { filled?: boolean }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={filled ? 0 : 1.3}
    />
  </svg>
);
export const ChevronLeft = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="m15 5-7 7 7 7" />
  </svg>
);
export const ChevronDown = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="m5 9 7 7 7-7" />
  </svg>
);
export const ChevronRight = ({ className }: IconProps) => (
  <svg viewBox="0 0 24 24" className={className} {...stroke}>
    <path d="m9 5 7 7-7 7" />
  </svg>
);

export function BrandIcon({ icon, className }: { icon: SimpleIcon; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d={icon.path} />
    </svg>
  );
}
