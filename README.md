# HFCS Training Institute — Reference Website

A React + Vite, multi-page reference build for the new HFCS Training
Institute website. Built with real routes (not a single scrolling page) —
7 pages, same structure as the Dynamic Designs project.

## Run it locally

```
npm install
npm run dev
```
(or `npm start` — both work)

Then open the local URL shown in the terminal (something like
`http://localhost:5173/`).

## Build for production

```
npm run build
```

Output goes to `dist/`.

## Pages

| Route                  | Page                          |
|-------------------------|-------------------------------|
| `/`                     | Home (hero + 3-track teaser + testimonials) |
| `/about`                | About Us                      |
| `/free-courses`         | Free Short Courses (WhatsApp/Telegram) |
| `/corporate-training`   | Facilitative Training for Companies |
| `/self-paced-courses`   | Self-Paced Professional Courses |
| `/facilitators`         | Our Facilitators / Partners   |
| `/contact`              | Contact                       |

Routing is handled by `react-router-dom` in `src/App.jsx`. `src/components/Layout.jsx`
wraps every page with the shared Header and Footer.

## What's "backend-ready" right now

All content that should eventually come from an admin panel / backend lives in
one file: `src/data.js`. This includes:

- Hotlines (plain list of numbers, no fixed location mapping) & contact email
- Bank details for course payment
- Free short courses (WhatsApp/Telegram) — each has a `status` of
  `'upcoming'` or `'completed'`, toggle this from the backend
- Sectors list
- Delivery modes (Online / On-site / Off-site) for corporate training
- Self-paced paid courses — title, category, brief, fee, image
- Facilitators/partners — name, title, credentials, bio
- Testimonials (currently placeholder/fake content, per request — swap for
  real ones when available)

## Structure

```
src/
  pages/        one file per route, thin wrapper around the matching component
  components/   Header, Footer, Layout, PageHeader, Logo + one file per section
  data.js       all editable content (see above)
  hooks/        scroll-reveal animation hook
  App.jsx       router setup (all 7 routes)
  index.css     design tokens (colors, fonts) + global styles
```

## Design system

- Colors: navy (#16213D) primary, amber (#C9802E) for CTAs/free-courses
  accent, forest green (#34503A) for the corporate/facilitative training
  page specifically (gives it its own visual identity since it's the
  main contractual offer).
- Type: Fraunces (serif, headlines) + Manrope (sans, body/UI).
- All images currently pull from Unsplash as placeholders — swap for real
  HFCS photography before launch.

## Still needs real content before launch

- Real HFCS logo file (currently a rebuilt SVG approximation)
- Real facilitator photos (currently initials avatars)
- Real testimonials (currently placeholder/fake, explicitly marked)
- Actual registration form PDF (the modal currently links to `#`)
- Terms & conditions page (currently links to `#`)
- Social media links in the footer (currently link to `#`)
- Contact form needs a real backend/email handler (EmailJS or similar —
  see Dynamic Designs project for reference pattern)
