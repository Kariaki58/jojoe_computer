# JoJoe Computer Services

Website, shop and admin dashboard for JoJoe Computer Services, Port Harcourt.

Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · Supabase · lucide-react.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000

**The site runs with no configuration at all.** Without Supabase it renders the
built-in content in `data/fallback.ts`, so the marketing site, the shop layout
and WhatsApp checkout all work before the database exists.

## Connecting Supabase

1. Create a project at supabase.com.
2. Run the SQL files in `supabase/` **in order** — see [supabase/README.md](supabase/README.md).
3. `cp .env.example .env.local` and fill in the values.
4. Restart the dev server, then sign up at `/login` with the email you added to
   `public.admins`.

`.env.local` is git-ignored. The **public key** is safe in the browser; the
**secret key** is server-only and must never be committed or prefixed with
`NEXT_PUBLIC_`.

## Routes

| Route | What it is |
| --- | --- |
| `/` | Homepage — hero, repairs/sales split, services, shop and work previews, contact |
| `/repairs` | Repairs and support: full service list, diagnosis, process, enquiry form |
| `/shop` | Product listing with category filters |
| `/shop/[slug]` | Product detail, add to basket, WhatsApp enquiry |
| `/training` | Courses, how it works, enquiry form |
| `/training/[slug]` | Course detail: modules, level, format, enrol on WhatsApp |
| `/projects` | Completed work, filterable by type (websites, repairs, setups…) |
| `/projects/[slug]` | Project detail — live site link, client and tags for web work |
| `/login` | Staff sign in |
| `/dashboard` | Overview: counts, latest orders and enquiries |
| `/dashboard/products` | Shop stock — create, edit, delete, image upload |
| `/dashboard/projects` | Work/portfolio — websites with live URLs, client and tags, plus repairs and setups |
| `/dashboard/training` | Courses — modules, duration, format, level, price, image |
| `/dashboard/orders` | Shop orders with status tracking |
| `/dashboard/enquiries` | Contact form submissions with status tracking |
| `/dashboard/content` | Services and testimonials |

## Adding your work

`/dashboard/projects` covers everything you have delivered, not just repairs.
For a website, set **Type** to `Website` or `Web app` and fill in:

- **Live site URL** — becomes a "Visit the site" button on the project page
- **Client** — leave blank if the job is confidential
- **Tags** — e.g. `Next.js`, `Responsive`, `SEO`; shown on the card and detail page
- **Cover photo** and extra gallery images

The Work page then filters by type, so visitors can look at only the websites.

## How the shop works

Checkout hands off to WhatsApp, but the order is **recorded first**:

1. The basket lives in `localStorage` (`lib/cartStore.ts`, read through
   `useSyncExternalStore` so server and client renders agree).
2. On checkout, `submitOrder` re-reads prices from the database — the browser's
   figures are never trusted — writes the order, and returns a reference.
3. The client opens `wa.me` with the same details pre-filled.

So if the customer never presses send in WhatsApp, the order is still in
`/dashboard/orders`.

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` to the destination number in full
international format (digits only). Without it, the local number in
`data/site.ts` is converted using the standard Nigerian rule.

## Security model

- The **public key** is used in the browser. Row Level Security lets it read
  only rows where `published = true`, and it cannot write anything, anywhere.
- The **secret key** is used only inside Server Actions. It bypasses RLS, so
  every action calls `requireAdmin()` first (`lib/supabase/auth.ts`).
- Customer submissions are inserted server-side. There is deliberately **no
  public INSERT policy**, so nobody can write to your tables from a browser
  console.
- `middleware.ts` is a first gate on `/dashboard`; admin membership is
  re-checked on the server for every dashboard page and every action.
- No database triggers are used. `updated_at` is written by the app.

## Structure

```
app/
  layout.tsx              fonts, metadata, structured data
  (site)/                 public pages — nav, footer, basket
  dashboard/              admin area (own layout, no marketing chrome)
  login/
  actions/
    public.ts             enquiry + order submission
    admin.ts              dashboard writes, image upload
components/
  Hero, PathSplit, Services, FeaturedService, ShopPreview,
  ProjectsPreview, WhyJoJoe, Process, About, Testimonials,
  Location, Contact, Footer, Navbar
  shop/                   CartProvider, CartDrawer, CartButton,
                          AddToCartButton, ProductCard
  dashboard/              nav, forms, uploader, status controls
  ui/                     Button, Logo, PageHeader, Reveal, MapPlaceholder…
data/
  site.ts                 brand + contact details (single source of truth)
  fallback.ts             content used when Supabase isn't connected
  reasons.ts, process.ts  static marketing copy
lib/
  supabase/               clients, typed rows, public + admin queries, auth
  cartStore.ts, whatsapp.ts, format.ts, icons.ts, utils.ts
supabase/                 SQL to run in the Supabase editor
scripts/build-og-image.py regenerates public/og.png
```

## Things to replace before launch

| What | Where |
| --- | --- |
| Products | `/dashboard/products` — the six seeded items are samples with no prices |
| Projects | `/dashboard/projects` — seeded samples, including one website example |
| Courses | `/dashboard/training` — the two seeded courses have placeholder durations and no price. The outlines describe what is taught and claim no certification, job placement or graduate numbers — keep it that way unless it can be backed up |
| Testimonials | `/dashboard/content` — **placeholders, not real reviews.** While any is marked "sample", the site shows a disclaimer. Untick it only for genuine, permission-granted feedback |
| About copy | `components/About.tsx` — claims no awards, years in business, staff or client numbers. Add those only when verifiable |
| Map | `components/ui/MapPlaceholder.tsx` — swap the `<svg>` for a Google Maps embed; the snippet is in the file's comment |
| Site URL | `NEXT_PUBLIC_SITE_URL` — used for canonical URLs, Open Graph and structured data |

## Brand assets

`public/logojojo.png` is the master file. Two crops are derived from it:

- `public/logo-mark.png` — icon only, used in the nav and footer; legible on
  light and dark surfaces.
- `public/logo-full.png` — full lockup. Light backgrounds only: the navy
  wordmark has too little contrast on the dark sections.

Regenerate with ffmpeg:

```bash
ffmpeg -i public/logojojo.png -vf "crop=177:148:0:158" -pix_fmt rgba -y public/logo-mark.png
```

`public/og.png` (the 1200×630 social card) is generated ahead of time:

```bash
python3 scripts/build-og-image.py
```

## Design notes

- Small palette: near-black, white, two greys, and one accent
  (`--color-accent`, `#0f62fe`) reserved for calls to action and active states.
- Type scale, spacing rhythm and motion tokens are defined once in
  `app/globals.css` (`.type-*`, `.section-y`, `.shell`).
- Section reveals are progressive enhancement: content is visible without
  JavaScript, and all motion is disabled under `prefers-reduced-motion: reduce`.
- Accessibility: semantic landmarks, one `<h1>` per page, labelled form fields
  with `aria-invalid`/`aria-describedby`, a skip link, visible focus rings, and
  `inert` on the closed mobile menu and basket.
