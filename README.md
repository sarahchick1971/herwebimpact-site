# Her Web Impact website (Next.js)

The redesigned herwebimpact.org.uk as a Next.js project (App Router, TypeScript, plain CSS).

## Run it

You need Node.js 20 or later. In VS Code choose File > Open Folder, pick this folder, then open a terminal (Terminal > New Terminal) and run:

```powershell
npm install
npm run dev
```

Open http://localhost:3000. To check a production build, run `npm run build` then `npm start`.

## What is in the folder

| Path | What it is |
| --- | --- |
| `app/page.tsx` | Home |
| `app/programmes/page.tsx` | Programmes |
| `app/work-with-us/page.tsx` | Work with us |
| `app/our-impact/page.tsx` | Our impact |
| `app/about/page.tsx` | About |
| `app/contact/page.tsx` | Contact |
| `app/her-digital-empowerment-report/page.tsx` | Plain-English evaluation report |
| `app/accessibility/page.tsx` | Accessibility statement |
| `app/privacy/page.tsx` | Privacy notice |
| `app/cookies/page.tsx` | Cookies and cookie settings |
| `app/layout.tsx` | Shared shell: skip link, cookie banner, header, footer, fonts |
| `app/globals.css` | All styles. Brand colours are set once at the top, in `:root` |
| `app/sitemap.ts`, `app/robots.ts` | Search engine files |
| `components/` | Header (with the mobile menu), Footer, CookieBanner, CookieSettings, ContactForm, HeroZoom, LargerTextButton, JumpLinks, Analytics |
| `lib/cookies.ts` | Reads and saves the visitor's cookie choice |
| `public/images/` | Logos and the workshop photo |

Each page sets its own title, description and canonical address in the `metadata` export at the top of the file.

The Outfit font is bundled with the site (`@fontsource/outfit`), so nothing is requested from Google Fonts.

## Putting it into your existing Next.js project

This folder runs on its own, and using it as the new project is the simplest route. If you want to keep your existing repository instead:

1. Copy `app/`, `components/`, `lib/` and `public/images/` into it, replacing the old pages.
2. Run `npm install @fontsource/outfit`.
3. Check `tsconfig.json` has the `@/*` path alias (`"paths": { "@/*": ["./*"] }`).
4. `app/globals.css` replaces your current global styles. This site does not use Tailwind, so the Tailwind setup can be removed once the old pages are gone.

## Still to do before going live

Search the project for `className="ph"` to find every placeholder.

Content
- Programmes: dates, venue and numbers for the basic digital skills workshops, one-to-one support and monthly drop-ins.
- Participant number: the site says 36, the End of Grant form says 30. The report page uses 30. Make them match.
- Founder photos on the About page.
- Accessibility statement: known problems, test date, screen readers used, who tested, statement date.
- Privacy notice: suppliers, how long enquiries and analytics data are kept, date. Have it checked before publishing.
- Cookies page: analytics tool, cookie names and how long they last.
- A live company website must show the registered office address somewhere, for example in the footer or the privacy notice.

Build
- Contact form: `components/ContactForm.tsx` checks the fields but does not send. Connect it to a form service or an API route where the TODO is.
- Analytics: add your script in `components/Analytics.tsx` where the TODO is. That component only renders after a visitor accepts analytics cookies.
- Add a social sharing image (`app/opengraph-image.png`) and a favicon (`app/icon.png`).
- Welsh version, if wanted.

Accessibility
- Every page passes automated axe checks (WCAG 2.2 AA) at desktop and 320px widths, with and without reduced motion.
- Still needed: a manual check with a keyboard, a screen reader and 200% zoom. Automated tools do not catch everything.

Website by Her Web Solutions.

## Launch checklist

Done in the code
- The old `/gallery` address redirects to `/our-impact` (see `next.config.mjs`). Add any other old addresses there.
- Search Console: set the `GOOGLE_SITE_VERIFICATION` environment variable on the host to the code Google gives you. The check tag is then added to every page.
- Lighthouse (production build, 23 Nov 2026): accessibility, best practices and SEO 100 on the pages tested; performance 89 to 100 on mobile and 100 on desktop.

To do once the site is live
1. Google Search Console: add `https://www.herwebimpact.org.uk`, verify it (DNS record or the environment variable above), then submit `https://www.herwebimpact.org.uk/sitemap.xml`.
2. Check that `/gallery` redirects on the live site.
3. Google Business Profile: create or update the listing with the same name, address and phone number as the website footer.
4. Run Lighthouse again on the live address.

## Analytics

Two kinds are set up.

**Vercel Web Analytics and Speed Insights** (no cookies, always on). They only send data on the live Vercel site. To switch them on, open the project on vercel.com and enable Web Analytics and Speed Insights on their tabs, then redeploy.

**Google Analytics 4** (uses cookies, so it only loads after a visitor accepts analytics cookies). The property is "Her Web Impact CIC" under hello@herwebimpact.org.uk, measurement ID `G-C1PD5W47E3`. The ID is set in `components/Analytics.tsx`, so nothing needs setting on Vercel. To use a different property, set `NEXT_PUBLIC_GA_MEASUREMENT_ID` on Vercel or in `.env.local`.

Besides page views, Google Analytics records two custom events: `contact_click` (email and phone links) and `register_interest` (the "Register your interest" buttons). To record another, call `trackEvent('name')` from `lib/track.ts`.

Visitors who reject analytics cookies are not counted by Google Analytics, so its numbers will be lower than Vercel's.

## Contact form

The contact form sends through Formspree: the "HWI website contact" form in the hello@herwebimpact.org.uk Formspree account (free plan, 50 messages a month). Messages are emailed to hello@herwebimpact.org.uk and also listed under Submissions in Formspree. The address it posts to is set at the top of `components/ContactForm.tsx`.
