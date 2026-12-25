import { services } from "@/content/content";

/** Shared by the contact form (client) and the /api/quote route (server). */

export const serviceOptions = [
  ...services.map((s) => s.title),
  "Other / not sure",
];

export const uploadLimits = {
  maxFiles: 5,
  /** Images are resized in the browser before upload; this is the per-file cap after resizing. */
  maxFileBytes: 1.5 * 1024 * 1024,
  /** Stay under common serverless body limits (e.g. 4.5 MB on Vercel). */
  maxTotalBytes: 4 * 1024 * 1024,
  acceptedTypes: ["image/jpeg", "image/png", "image/webp"],
};

export type QuoteFields = {
  name: string;
  phone: string;
  email: string;
  service: string;
  suburb: string;
  description: string;
};

export type QuoteErrors = Partial<Record<keyof QuoteFields, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateQuote(f: QuoteFields): QuoteErrors {
  const e: QuoteErrors = {};
  const name = f.name.trim();
  if (!name) e.name = "Please enter your name.";
  else if (name.length > 100) e.name = "Please keep your name under 100 characters.";

  const digits = f.phone.replace(/[^\d]/g, "");
  if (!f.phone.trim()) e.phone = "Please enter a phone number.";
  else if (!/^[+\d\s()-]+$/.test(f.phone.trim()) || digits.length < 8 || digits.length > 15)
    e.phone = "Please enter a valid phone number.";

  if (!f.email.trim()) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(f.email.trim()) || f.email.length > 200)
    e.email = "Please enter a valid email address.";

  if (!f.service) e.service = "Please choose a service.";
  else if (!serviceOptions.includes(f.service)) e.service = "Please choose a service from the list.";

  if (!f.suburb.trim()) e.suburb = "Please enter your suburb.";
  else if (f.suburb.length > 100) e.suburb = "Please keep this under 100 characters.";

  const desc = f.description.trim();
  if (!desc) e.description = "Please tell us a little about your project.";
  else if (desc.length < 10) e.description = "Please add a little more detail (at least 10 characters).";
  else if (desc.length > 3000) e.description = "Please keep this under 3,000 characters.";

  return e;
}
