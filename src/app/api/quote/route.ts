import { site } from "@/config/site";
import { uploadLimits, validateQuote, type QuoteFields } from "@/lib/quote";

/**
 * Receives quote requests from the contact form.
 *
 * Delivery: set these environment variables to email each enquiry via
 * Resend (https://resend.com):
 *   RESEND_API_KEY     your Resend API key
 *   QUOTE_TO_EMAIL     where enquiries are sent (your inbox)
 *   QUOTE_FROM_EMAIL   a sender on a domain verified in Resend, e.g. "Website <quotes@yourdomain.com.au>"
 *
 * Without them, enquiries are logged to the server console in development
 * and rejected in production, so leads are never silently lost.
 */

const json = (body: unknown, status = 200) => Response.json(body, { status });

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return json({ ok: false, error: "We couldn't read your enquiry." }, 400);
  }

  // Honeypot: pretend success so bots don't retry.
  if (String(form.get("company") ?? "").trim()) return json({ ok: true });

  const fields: QuoteFields = {
    name: String(form.get("name") ?? ""),
    phone: String(form.get("phone") ?? ""),
    email: String(form.get("email") ?? ""),
    service: String(form.get("service") ?? ""),
    suburb: String(form.get("suburb") ?? ""),
    description: String(form.get("description") ?? ""),
  };
  const errors = validateQuote(fields);
  if (Object.keys(errors).length) {
    return json({ ok: false, error: "Please check the highlighted fields.", errors }, 422);
  }

  const photos = form.getAll("photos").filter((p): p is File => p instanceof File && p.size > 0);
  if (photos.length > uploadLimits.maxFiles) {
    return json({ ok: false, error: `Please attach no more than ${uploadLimits.maxFiles} photos.` }, 422);
  }
  let total = 0;
  for (const p of photos) {
    total += p.size;
    if (!uploadLimits.acceptedTypes.includes(p.type) || p.size > uploadLimits.maxFileBytes) {
      return json({ ok: false, error: "One of the photos isn't a supported image or is too large." }, 422);
    }
  }
  if (total > uploadLimits.maxTotalBytes) {
    return json({ ok: false, error: "The photos are too large in total. Please attach fewer." }, 422);
  }

  const { RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;

  if (!RESEND_API_KEY || !QUOTE_TO_EMAIL || !QUOTE_FROM_EMAIL) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote] Email delivery is not configured. Enquiry received:", {
        ...fields,
        photos: photos.map((p) => `${p.name} (${Math.round(p.size / 1024)} KB)`),
      });
      return json({ ok: true, delivered: false });
    }
    console.error("[quote] RESEND_API_KEY, QUOTE_TO_EMAIL or QUOTE_FROM_EMAIL is missing.");
    return json({ ok: false, error: "Our online form is temporarily unavailable." }, 503);
  }

  const rows: [string, string][] = [
    ["Name", fields.name],
    ["Phone", fields.phone],
    ["Email", fields.email],
    ["Service", fields.service],
    ["Suburb", fields.suburb],
  ];
  const html = `
    <h2 style="font-family:Arial,sans-serif;font-weight:600">New quote request</h2>
    <table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
      ${rows.map(([k, v]) => `<tr><td style="color:#6e6962">${k}</td><td>${escapeHtml(v)}</td></tr>`).join("")}
    </table>
    <p style="font-family:Arial,sans-serif;font-size:14px;white-space:pre-wrap;border-top:1px solid #e5e0d8;padding-top:12px">${escapeHtml(fields.description)}</p>
    <p style="font-family:Arial,sans-serif;font-size:12px;color:#6e6962">${photos.length} photo(s) attached. Sent from the ${escapeHtml(site.name)} website.</p>`;

  const attachments = await Promise.all(
    photos.map(async (p) => ({
      filename: p.name.replace(/[^\w.\- ]/g, "_").slice(0, 100) || "photo.jpg",
      content: Buffer.from(await p.arrayBuffer()).toString("base64"),
    })),
  );

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: QUOTE_FROM_EMAIL,
        to: QUOTE_TO_EMAIL.split(",").map((s) => s.trim()),
        reply_to: fields.email.trim(),
        subject: `Quote request: ${fields.service} in ${fields.suburb.trim()} (${fields.name.trim()})`,
        html,
        attachments,
      }),
    });
    if (!res.ok) {
      console.error("[quote] Resend error", res.status, await res.text().catch(() => ""));
      return json({ ok: false, error: "We couldn't send your enquiry just now." }, 502);
    }
  } catch (err) {
    console.error("[quote] Network error sending email", err);
    return json({ ok: false, error: "We couldn't send your enquiry just now." }, 502);
  }

  return json({ ok: true, delivered: true });
}
