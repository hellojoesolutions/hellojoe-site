# HelloJoe Business Solutions Website

Production-ready static launch build for **HelloJoe Business Solutions** (`hellojoe.solutions`).

## Included

- Main marketing homepage with interactive 10-minute lead intake
- Netlify Forms lead capture with confirmation page
- Pricing page
- RGV, McAllen, Mission, and Pharr local marketing pages
- Social Media Management service page
- Local SEO / Google Business Profile service page
- Resource hub and launch articles
- SEO metadata, canonical URLs, structured data, internal linking
- `robots.txt` and `sitemap.xml`
- Static QA report and SEO launch plan

## Primary positioning

**Less busywork. More business. With AI.**

AI consulting and automation first (Dec 2026 rebuild), with the existing marketing services kept underneath.

AI services (scoped per project, free first call):
- AI Consulting / AI game plan — `/ai-consulting`
- AI Automation — `/ai-automation`
- AI Receptionist, Chatbots, Voice Agents — `/ai-agents`
- AI Training — `/ai-training`
- AI Search Visibility — `/ai-search-visibility`
- Industry pages — `/ai-for-medical-practices`, `/ai-for-law-firms`
- Spanish landing page — `/es/`

Marketing starting prices (unchanged):
- Get Found — $99/month
- Social Media — $499/month
- Websites — $1,250
- Custom Apps / Systems — custom quote

## Short lead forms

Every short form on the site posts to the same Netlify form as the 10-minute intake (`hellojoe-lead`) and carries the same field names (unused ones as empty hidden inputs). Netlify keeps only one field list per form name, so every `hellojoe-lead` form must list the same fields or submissions lose data. One notification rule covers all leads. The hidden `services` value says which page and form the message came from. Shared pieces live in `assets/hj-ai.css` and `assets/hj-lead.js`.

## AI search files

- `llms.txt` — plain-language map of the business for AI assistants
- `robots.txt` — search and AI crawlers explicitly allowed
- `sitemap.xml` — all pages, with English/Spanish alternates
- JSON-LD on every new page: ProfessionalService, Service, FAQPage, BreadcrumbList, Article

## Business information

- Website: https://hellojoe.solutions
- Email: joe@hellojoe.solutions
- Phone: 956-884-1418
- Market: Rio Grande Valley / South Texas

## CMS

Sanity project: **HelloJoe Business Solutions**  
Project ID: `rvjyvgc8`  
Dataset: `production`  
Studio: https://hellojoe-business-solutions.sanity.studio/

API credentials are intentionally not stored in this repository.

## Production deployment

The site is configured for **Netlify** from the repository root.

Recommended Netlify settings:
- Repository: `hellojoesolutions/hellojoe-site`
- Production branch: `main`
- Build command: leave blank
- Publish directory: `.`
- Canonical domain: `https://hellojoe.solutions`
- Redirect `www.hellojoe.solutions` to `hellojoe.solutions`

`netlify.toml` contains clean-URL routing for service, city, pricing, and resource pages plus baseline security and asset-cache headers.

## Lead intake

The 10-minute intake is configured as a Netlify Form named `hellojoe-lead`. It collects the requested services, business/contact information, preferred call type/date/time, and optional context, then routes successful submissions to `thanks.html`.

## After hosting is connected

- Configure Netlify form submission notifications for `joe@hellojoe.solutions`
- Connect `hellojoe.solutions` and `www.hellojoe.solutions`
- Preserve all existing Google email MX/TXT records during DNS changes
- Add GA4 and conversion events
- Verify Search Console and submit `/sitemap.xml`
- Add Microsoft Clarity if desired
- Continue Google Business Profile optimization
- Add verified testimonials/case-study metrics as they become available
