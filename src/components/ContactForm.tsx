"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { serviceOptions, uploadLimits, validateQuote, type QuoteErrors, type QuoteFields } from "@/lib/quote";
import { site, telHref, whatsappHref } from "@/config/site";
import { ArrowRight, Check, ChevronDown, Close, Phone, Upload } from "./ui";
import { PREFILL_EVENT, type QuotePrefill } from "./quote-prefill";

const empty: QuoteFields = { name: "", phone: "", email: "", service: "", suburb: "", description: "" };
type Status = "idle" | "submitting" | "success" | "error";
type Photo = { id: string; file: File; url: string };

const MAX_EDGE = 2000;

/** Downscale photos in the browser so uploads stay small and fast. */
async function compressImage(file: File): Promise<File> {
  try {
    const bitmap = await createImageBitmap(file);
    const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
    if (scale === 1 && file.size <= uploadLimits.maxFileBytes) {
      bitmap.close();
      return file;
    }
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(bitmap.width * scale);
    canvas.height = Math.round(bitmap.height * scale);
    canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    bitmap.close();
    const blob = await new Promise<Blob | null>((r) => canvas.toBlob(r, "image/jpeg", 0.82));
    if (!blob) return file;
    return new File([blob], file.name.replace(/\.\w+$/, "") + ".jpg", { type: "image/jpeg" });
  } catch {
    return file;
  }
}

const formatBytes = (b: number) => (b > 1024 * 1024 ? `${(b / 1024 / 1024).toFixed(1)} MB` : `${Math.round(b / 1024)} KB`);

export function ContactForm() {
  const [values, setValues] = useState<QuoteFields>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof QuoteFields, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [serverError, setServerError] = useState("");
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [photoError, setPhotoError] = useState("");
  const [processing, setProcessing] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const photosRef = useRef<Photo[]>([]);
  useEffect(() => {
    photosRef.current = photos;
  }, [photos]);

  const errors: QuoteErrors = validateQuote(values);
  const show = (k: keyof QuoteFields) => (submitted || touched[k]) && errors[k];

  // Pre-fill from the cost calculator.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const d = (e as CustomEvent<QuotePrefill>).detail;
      setStatus("idle");
      setValues((v) => ({
        ...v,
        service: d.service && serviceOptions.includes(d.service) ? d.service : v.service,
        description: d.description ?? v.description,
      }));
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  // Release preview URLs on unmount.
  useEffect(() => () => photosRef.current.forEach((p) => URL.revokeObjectURL(p.url)), []);

  const set = (k: keyof QuoteFields) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setValues((v) => ({ ...v, [k]: e.target.value }));
  const blur = (k: keyof QuoteFields) => () => setTouched((t) => ({ ...t, [k]: true }));

  const addPhotos = async (e: ChangeEvent<HTMLInputElement>) => {
    const picked = Array.from(e.target.files ?? []);
    e.target.value = "";
    setPhotoError("");
    if (!picked.length) return;
    const room = uploadLimits.maxFiles - photos.length;
    if (room <= 0) return setPhotoError(`You can attach up to ${uploadLimits.maxFiles} photos.`);
    const valid = picked.filter((f) => uploadLimits.acceptedTypes.includes(f.type));
    if (valid.length < picked.length) setPhotoError("Some files were skipped. Please use JPG, PNG or WebP images.");
    if (valid.length > room) setPhotoError(`Only the first ${room} photo${room === 1 ? "" : "s"} were added (maximum ${uploadLimits.maxFiles}).`);

    setProcessing(true);
    const compressed = await Promise.all(valid.slice(0, room).map(compressImage));
    setProcessing(false);

    let total = photos.reduce((s, p) => s + p.file.size, 0);
    const next: Photo[] = [];
    for (const file of compressed) {
      if (file.size > uploadLimits.maxFileBytes || total + file.size > uploadLimits.maxTotalBytes) {
        setPhotoError("Some photos were too large to attach. You can send more photos after we reply.");
        continue;
      }
      total += file.size;
      next.push({ id: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`, file, url: URL.createObjectURL(file) });
    }
    setPhotos((p) => [...p, ...next]);
  };

  const removePhoto = (id: string) =>
    setPhotos((ps) => {
      const p = ps.find((x) => x.id === id);
      if (p) URL.revokeObjectURL(p.url);
      return ps.filter((x) => x.id !== id);
    });

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      const first = Object.keys(errors)[0];
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("submitting");
    setServerError("");
    const fd = new FormData(formRef.current!);
    fd.delete("photos");
    photos.forEach((p) => fd.append("photos", p.file, p.file.name));
    try {
      const res = await fetch("/api/quote", { method: "POST", body: fd });
      const data = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
      if (!res.ok || !data.ok) throw new Error(data.error || "Something went wrong sending your enquiry.");
      setStatus("success");
      setValues(empty);
      setTouched({});
      setSubmitted(false);
      photos.forEach((p) => URL.revokeObjectURL(p.url));
      setPhotos([]);
    } catch (err) {
      setStatus("error");
      setServerError(err instanceof Error ? err.message : "Something went wrong sending your enquiry.");
    } finally {
      requestAnimationFrame(() => statusRef.current?.focus());
    }
  };

  if (status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="border border-line bg-white p-8 outline-none sm:p-12">
        <span className="flex size-12 items-center justify-center bg-ink text-white"><Check className="size-6" /></span>
        <h3 className="mt-8 font-display text-2xl leading-tight">Thank you. Your enquiry has been sent.</h3>
        <p className="mt-4 max-w-md text-[1rem] leading-relaxed text-muted">
          We&rsquo;ll be in touch shortly to talk through your project and arrange a time to measure. If it&rsquo;s
          urgent, call us on{" "}
          <a href={telHref} className="whitespace-nowrap text-ink underline decoration-sand-dark underline-offset-4">{site.phone.display}</a>.
        </p>
        <button type="button" onClick={() => setStatus("idle")} className="mt-10 text-[0.9rem] font-medium underline decoration-sand-dark underline-offset-[6px] hover:decoration-ink">
          Send another enquiry
        </button>
      </div>
    );
  }

  const fieldProps = (k: keyof QuoteFields) => ({
    id: `quote-${k}`,
    name: k,
    value: values[k],
    onChange: set(k),
    onBlur: blur(k),
    "aria-invalid": !!show(k),
    "aria-describedby": show(k) ? `quote-${k}-error` : undefined,
    className: "field",
  });
  const err = (k: keyof QuoteFields) =>
    show(k) ? <p id={`quote-${k}-error`} className="field-error">{errors[k]}</p> : null;

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="border border-line bg-white p-6 sm:p-10" aria-labelledby="contact-form-heading">
      <h3 id="contact-form-heading" className="font-display text-2xl">Request a free quote</h3>
      <p className="mt-2 text-[0.88rem] text-muted">All fields are required unless marked optional.</p>

      {status === "error" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-6 border-l-2 border-red-700 bg-red-50 px-5 py-4 text-[0.9rem] text-red-900 outline-none">
          <p className="font-medium">Your enquiry wasn&rsquo;t sent.</p>
          <p className="mt-1">
            {serverError} Please try again, or call us on{" "}
            <a href={telHref} className="underline">{site.phone.display}</a>.
          </p>
        </div>
      )}

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="quote-name" className="field-label">Full name</label>
          <input {...fieldProps("name")} type="text" autoComplete="name" />
          {err("name")}
        </div>
        <div>
          <label htmlFor="quote-phone" className="field-label">Phone</label>
          <input {...fieldProps("phone")} type="tel" autoComplete="tel" inputMode="tel" />
          {err("phone")}
        </div>
        <div>
          <label htmlFor="quote-email" className="field-label">Email</label>
          <input {...fieldProps("email")} type="email" autoComplete="email" />
          {err("email")}
        </div>
        <div>
          <label htmlFor="quote-service" className="field-label">Service</label>
          <div className="relative">
            <select {...fieldProps("service")} className="field appearance-none pr-10">
              <option value="">Select a service</option>
              {serviceOptions.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
            <ChevronDown className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2" />
          </div>
          {err("service")}
        </div>
        <div>
          <label htmlFor="quote-suburb" className="field-label">Suburb</label>
          <input {...fieldProps("suburb")} type="text" autoComplete="address-level2" />
          {err("suburb")}
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="quote-description" className="field-label">Project description</label>
          <textarea {...fieldProps("description")} rows={6} placeholder="Room, approximate size, tiles chosen (if any), timing…" className="field resize-y" />
          {err("description")}
        </div>

        {/* Photos */}
        <div className="sm:col-span-2">
          <span className="field-label" id="quote-photos-label">
            Photos <span className="font-normal text-muted">(optional, up to {uploadLimits.maxFiles})</span>
          </span>
          <label
            htmlFor="quote-photos"
            className="flex cursor-pointer items-center gap-4 border border-dashed border-stone-200 px-5 py-5 transition-colors hover:border-ink has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ink"
          >
            <Upload className="size-5 shrink-0 text-sand-dark" />
            <span className="text-[0.88rem] text-graphite">
              {processing ? "Preparing photos…" : "Add photos of the area. They help us quote accurately."}
              <span className="block text-[0.76rem] text-muted">JPG, PNG or WebP · resized automatically</span>
            </span>
            <input
              id="quote-photos"
              name="photos"
              type="file"
              accept={uploadLimits.acceptedTypes.join(",")}
              multiple
              onChange={addPhotos}
              disabled={processing || photos.length >= uploadLimits.maxFiles}
              aria-describedby={photoError ? "quote-photos-error" : undefined}
              className="sr-only"
            />
          </label>
          {photoError && <p id="quote-photos-error" className="field-error">{photoError}</p>}
          {photos.length > 0 && (
            <ul className="mt-4 grid grid-cols-3 gap-3 sm:grid-cols-5" aria-label="Attached photos">
              {photos.map((p) => (
                <li key={p.id} className="relative">
                  {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
                  <img src={p.url} alt={`Attached photo: ${p.file.name}`} className="aspect-square w-full object-cover" />
                  <span className="mt-1 block truncate text-[0.7rem] text-muted">{formatBytes(p.file.size)}</span>
                  <button
                    type="button"
                    onClick={() => removePhoto(p.id)}
                    className="absolute right-1 top-1 flex size-7 items-center justify-center bg-white/95 text-ink"
                    aria-label={`Remove ${p.file.name}`}
                  >
                    <Close className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Honeypot: hidden from people, often filled by bots. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label htmlFor="quote-company">Company</label>
          <input id="quote-company" name="company" type="text" tabIndex={-1} autoComplete="off" />
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "submitting" || processing}
          className="inline-flex items-center justify-center gap-2.5 bg-ink px-7 py-4 text-[0.92rem] font-medium text-white transition-colors hover:bg-charcoal disabled:cursor-wait disabled:opacity-70"
        >
          {status === "submitting" ? "Sending…" : "Send my enquiry"}
          {status !== "submitting" && <ArrowRight className="size-4" />}
        </button>
        <p className="text-[0.8rem] text-muted">
          Prefer to talk?{" "}
          <a href={telHref} className="inline-flex items-center gap-1 text-ink underline decoration-sand-dark underline-offset-4">
            <Phone className="size-3.5" /> Call
          </a>{" "}
          or{" "}
          <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="text-ink underline decoration-sand-dark underline-offset-4">
            WhatsApp us
          </a>
          .
        </p>
      </div>
    </form>
  );
}
