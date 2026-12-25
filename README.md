# Trowelled — tiling business website

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS 4.

```bash
npm run dev     # http://localhost:3000
npm run build   # production build
npm start       # serve the production build
```

## Before going live: replace the placeholders

Nothing about the business has been invented. Anything not yet real is in
`[square brackets]` or labelled **Placeholder** on the page.

| What | Where |
| --- | --- |
| Business name, phone, WhatsApp number, email, address, hours | `src/config/site.ts` |
| Licence, ABN, insurance, warranty, years of experience | `src/config/site.ts` → `credentials` |
| Service areas, social links, Google rating and review count | `src/config/site.ts` |
| Calculator rates (**the current ones are example numbers only**) | `src/config/pricing.ts` |
| Services, process, Why Choose Us copy | `src/content/content.ts` |
| Customer reviews (paste genuine reviews word for word) | `src/content/content.ts` → `testimonials` |
| Partner logos and product brands | `src/content/content.ts` → `partners`, `brands` (logo files go in `public/logos/`) |
| Project photos and the before/after pair | `src/content/content.ts` → `gallery`, `beforeAfter` |
| Owner story paragraph | `src/components/About.tsx` |
| Hero, About and Why Choose Us photos | `public/images/placeholder/` (imported in the components) |

When you replace an item, remove its `placeholder: true` flag and its label goes away.

The photos in `public/images/placeholder/` are stock images from Unsplash
(Unsplash licence). They stand in for real project photography and shouldn't
be presented as your own work.

## Contact form delivery

The form posts to `src/app/api/quote/route.ts`. It validates the input on the
client and again on the server, has a honeypot field, and resizes photos in the
browser before uploading them. Enquiries are emailed through
[Resend](https://resend.com). Copy `.env.example` to `.env.local` and set:

```
RESEND_API_KEY=...
QUOTE_TO_EMAIL=you@yourdomain.com.au
QUOTE_FROM_EMAIL="Website <quotes@yourdomain.com.au>"   # domain verified in Resend
NEXT_PUBLIC_SITE_URL=https://www.yourdomain.com.au
```

Without these variables, enquiries are logged to the terminal in development.
In production the form shows an error with your phone number, so no lead is
lost without anyone knowing.
