# JoJoe Computer Services — website

Frontend-only marketing site for JoJoe Computer Services, Port Harcourt.
Next.js (App Router) · React · TypeScript · Tailwind CSS v4 · lucide-react.

No backend, no database, no auth, no payments. Every piece of dynamic-looking
content comes from typed mock data under `data/`.

## Running it

```bash
npm install
```

```bash
npm run dev
```

Then open http://localhost:3000

```bash
npm run build
```

## Structure

```
app/
  layout.tsx        metadata, fonts, LocalBusiness structured data
  page.tsx          composes the one-page site
  globals.css       design tokens, type scale, motion
  icon.png          favicon (generated from the brand mark)
  apple-icon.png    iOS home-screen icon
components/
  Navbar.tsx        sticky nav, scroll state, scrollspy, mobile panel
  Hero.tsx          + HeroVisual.tsx (client: parallax and pointer tilt)
  Services.tsx      + ServiceCta.tsx (client: "Learn more" bridge)
  FeaturedService.tsx
  WhyJoJoe.tsx  Process.tsx  About.tsx  Testimonials.tsx
  Location.tsx  Contact.tsx  + ContactForm.tsx (client)
  Footer.tsx
  ui/               Button, Logo, MapPlaceholder, Reveal, SectionHeading, SocialIcons
data/
  site.ts           brand + contact details (single source of truth)
  services.ts  reasons.ts  process.ts  testimonials.ts
lib/
  utils.ts          cn(), reduced-motion helpers, scrollToId()
  serviceRequest.ts services grid -> contact form bridge
scripts/
  build-og-image.py regenerates public/og.png
```

Only four components ship JavaScript to the browser (`Navbar`, `HeroVisual`,
`ServiceCta`, `ContactForm`). Everything else is a server component.

## Things to replace before launch

| What | Where | Note |
| --- | --- | --- |
| Testimonials | `data/testimonials.ts` | **Placeholder samples, not real reviews.** A disclaimer is shown under the section — delete it in `components/Testimonials.tsx` once genuine feedback is in. |
| About copy | `components/About.tsx` | Placeholder wording. Deliberately claims no awards, years in business, staff counts, or client numbers — add those only when verifiable. |
| Map | `components/ui/MapPlaceholder.tsx` | Stylised illustration. Swap the `<svg>` for a Google Maps embed; the iframe snippet is in the file's comment. |
| Contact form | `components/ContactForm.tsx` | Submission is simulated with a timeout (see the `TODO`). Wire it to an API route, form service, or email provider, and surface network failures. |
| Site URL | `data/site.ts` (`url`) | Used for canonical URL, Open Graph, and structured data. |

Brand details (phone, email, address, social links) all live in `data/site.ts`
and propagate everywhere, including the JSON-LD.

## Brand assets

`public/logojojo.png` is the master file supplied by the client. Two crops are
derived from it:

- `public/logo-mark.png` — icon only. Used in the nav and footer; legible on
  light and dark surfaces.
- `public/logo-full.png` — full horizontal lockup. Light backgrounds only: the
  navy wordmark has too little contrast on the dark sections.

To regenerate them (requires ffmpeg):

```bash
ffmpeg -i public/logojojo.png -vf "crop=177:148:0:158" -pix_fmt rgba -y public/logo-mark.png
```

## Social share card

`public/og.png` (1200×630) is generated ahead of time rather than at request
time, so there is no runtime image dependency. Re-run after changing brand copy:

```bash
python3 scripts/build-og-image.py
```

## Design notes

- Palette is deliberately small: near-black, white, two greys, and one accent
  (`--color-accent`, `#0f62fe`) reserved for calls to action and active states.
- Type scale, spacing rhythm, and motion tokens are defined once in
  `app/globals.css` (`.type-*`, `.section-y`, `.shell`).
- Section reveals are progressive enhancement: content is visible without
  JavaScript, and all motion is disabled under `prefers-reduced-motion: reduce`.
- Accessibility: semantic landmarks, one `<h1>`, labelled form fields with
  `aria-invalid`/`aria-describedby`, a skip link, visible focus rings, and an
  `inert` mobile panel when closed.
