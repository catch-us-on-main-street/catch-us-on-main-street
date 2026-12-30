@AGENTS.md

# Catch Us on Main Street: project brief

The website for Catch Us on Main Street, an elevated family travel business in Prosper, Texas. Jennifer owns the business and every account. LeBron maintains the site with Claude Code as her tech support.

Roadmap and website requests: https://claude.ai/artifact/TYrDVciduh111T1T46m3L6

## Hard rules

- **Never change email DNS records** (MX, SPF, DKIM, DMARC) for catchusonmainstreet.com. When the website moves to the domain, change only the website records.
- **Nothing big goes live without her approval.** `main` auto-deploys to production on Netlify. New sections, pages, and redesigns go on a branch with a pull request, which produces a preview at `deploy-preview-<PR number>--catch-us-main-street.netlify.app`. Merge only after she approves. Small fixes (a typo, a price, a swapped photo) can go straight to `main`.
- **Only use photos she owns or has permission to use.** Never add stock or hotlinked images.
- Full-size originals stay out of git (`design-originals/` is ignored). Web copies in `public/` are resized to 1800px on the long edge, with GPS and location data stripped.

## Brand

- Colors (in `tailwind.config.ts`), three only since Dec 16, 2026: cream `#F5F2EF` (page backgrounds, and text on teal or espresso), teal `#0F4C5C` (headlines, buttons, links, accents, thin rules, full-color sections), espresso `#261E1B` (body text and the footer). White is fine for cards. No goldenrod or mauve, or lighter golds or pinks made from them. Never teal text on espresso or espresso text on teal: on espresso and over photos, accents are cream.
- Logos: her `1.png` espresso, `2.png` cream (as `public/logo-cream*.png`, for teal, espresso or photo backgrounds), `3.png` teal (as `public/logo.png`). Never `4.png` or `5.png`.
- Fonts: Playfair Display (`font-display`) for headings, Geist for body text.
- Look: quiet luxury, modeled on thebookingclubtravel.com and maryyosttravel.com. Small uppercase eyebrows with wide letter spacing (`tracking-luxe`, `tracking-airy`), light-weight body text, lots of space, and short teal divider lines (cream on dark backgrounds).
- Voice: warm, calm, and family-first. Focus on what the family feels, not on luxury jargon. Never use hype or exclamation marks.

## Business facts

These live in `app/_components/site-info.ts`, so change them there and every page picks them up.

- Services (effective January 4, 2027, from Jennifer's guide): The Stay $200, complimentary only when they know the exact hotel, resort or sailing and it's $4,000+ before taxes, fees and flights · The Curated Journey $450, up to six travelers · The Concierge Journey from $650, including all theme park trips · The Gathering $250 setup + $50 per room, 8+ rooms · The Itinerary $250, one line on the Services page only, for trips people booked themselves, no theme parks. **Every price is in `app/_components/pricing.ts` and nowhere else.** Never publish the old names (The Full Journey, The Milestone Journey, The Main Street Experience, The Storyline Trip, Hotel Only), "$400" as a starting fee, "trip design fee", "consultation", commission or how suppliers pay, add-on fees, or anything saying the fee pays for Disney dining, ride or Lightning Lane reservations. No Disney logos, characters or castle imagery.
- Never post her How We Work Together guide, on the site or in this repo. She sends it once a Discovery Call is booked. The Discovery Call is 30 minutes. The main button says "Start Your Trip Inquiry".
- Writing: no em dashes, "I" not "we" for the business, and "Catch Us on Main Street Travel Co." in every page title.
- Client hours: Monday to Thursday, 9:30 AM to 2:30 PM CT. Evening calls Tuesday and Thursday, 7 to 8 PM CT.
- Inquiries go through her Travefy form (`INQUIRY_FORM_URL`, on catchusonmainstreet.com), which clients use today. The on-site form is built but stays off (`INQUIRY_FORM_MODE`) until the move is agreed with her. See `docs/inquiry-form-migration.md`.
- Specialties: credentialed Disney and Universal advisor, travel planning around food allergies and medical needs, multigenerational trips.

## Where things are

- Pages: `app/page.tsx` (Home), `app/services`, `app/about`, `app/start-here`. Shared pieces are in `app/_components/`.
- Forms: Netlify Forms, registered via the static `public/__forms.html` and posted with `fetch`. Form detection must be enabled in Netlify.
- Hosting: Netlify site `catch-us-main-street`. Code: GitHub `catch-us-on-main-street/catch-us-on-main-street`, in her organization.
- The repo is **public**, because Netlify's free and Personal plans can't deploy private organization repos. Never commit passwords, API keys, `.env` files, client details, or full-size photos. Keep secrets in Netlify environment variables.
- Domain: catchusonmainstreet.com is registered with Amazon and its DNS is on Route 53, both held by Travefy until the domain moves (roadmap Phase 1). Its email currently runs through Travefy.

## Before calling a change done

Run `npm run check` (lint, content tests, build, built-page tests). Follow `TESTING.md`. Then check the changed pages at phone (390px), tablet (768px), and laptop (1440px) widths for overflow, broken images, and missing alt text.
