# Trip Inquiry Form: where it lives at launch

**Status: not decided. Talk with Jennifer before changing anything on the domain.**
Clients use her Travefy form today, and the site keeps sending them there until this is agreed.

## What we know (December 17, 2026)

- The live form is `https://catchusonmainstreet.com/f/6ws9rqwaqzuqra2uwxzcwqwfye4vpkzy4q`, served by Travefy. It returned 200 today (`npm run check:form`).
- Travefy holds catchusonmainstreet.com: registered with Amazon, DNS on Route 53, both in Travefy's account.
- Her `jennifer@` email runs through Travefy on the same domain. **A full domain transfer shuts that email off.**
- Her email signature links to the form. Any other old links (Instagram bio, Linktree, the guide PDF) may too.
- The new website runs on Netlify at `catch-us-main-street.netlify.app`.
- Hard rule: never change MX, SPF, DKIM or DMARC records. Change only website records.

## What's already built

| Piece | Where | State |
| --- | --- | --- |
| Switch between Travefy and the on-site form | `INQUIRY_FORM_MODE` in `app/_components/site-info.ts` | **Travefy** (default) |
| Preview the on-site form without changing code | Netlify env var `NEXT_PUBLIC_INQUIRY_FORM_MODE=onsite`, Deploy Previews context only | Not set |
| On-site form, matched to the January 4, 2027 services | `app/_components/inquiry-form.tsx` | Built, hidden |
| Netlify Forms registration | `public/__forms.html` (`trip-inquiry`) | Registered on every deploy |
| Discovery Call link, shown only after submitting | `DISCOVERY_CALL_URL` in `site-info.ts` | Empty until she sends it |
| Live link check | `npm run check:form -- <other links>` | Ready |
| Tests that keep Travefy the default | `tests/content.test.mjs`, `tests/build-output.test.mjs` | Passing |

Every "Start Your Trip Inquiry" button goes to `/start-here`. In Travefy mode, that page links to her Travefy form; in on-site mode, it shows the on-site form. Changing where clients go is one line.

## The options

### A. Keep the form on Travefy. Website on `www` only.
Point only `www.catchusonmainstreet.com` at Netlify (one CNAME record). Travefy keeps the bare domain, the form, and email.
- Form and signature link: unchanged, nothing breaks.
- Email: untouched.
- Catch: `catchusonmainstreet.com` without `www` still shows the Travefy site unless Travefy can redirect its home page to `www` while keeping `/f/...` working. **Ask Travefy.**

### B. Website on the bare domain. Form stays on Travefy at another address.
Netlify serves the whole domain. The website records move (A/ALIAS and `www`); mail records stay exactly as they are.
- Needs a second address for the Travefy form: a Travefy-hosted URL, or a subdomain such as `plan.catchusonmainstreet.com` pointed at Travefy. **Ask Travefy which they support.**
- Old links keep working with a Netlify redirect: `/f/*  https://<new form address>/f/:splat  301`.
- Email: untouched, as long as only website records change.

### C. Move inquiries onto the website (Netlify Forms).
Same domain setup as B, and clients use the on-site form.
- She loses whatever Travefy does with a form entry automatically (client record, trip creation). **Ask her what she relies on.**
- Old `/f/...` links redirect to `/start-here`.
- She gets each inquiry by email from Netlify (set under Forms > Notifications).

## Questions for the conversation

1. Does Travefy create anything automatically from a form entry that she depends on?
2. Should `catchusonmainstreet.com` without `www` show the new site at launch, or is `www` enough for now?
3. Does she want the `jennifer@` email to stay on Travefy? (Assume yes. Nothing here changes it.)
4. Where else does the form link appear? (Signature, Instagram, the guide PDF, old emails.)
5. Her Discovery Call booking link, for the thank-you screen.
6. The fee question on her Travefy form still shows the old tiers. These are the choices to replace them with (the same list the on-site form uses):
   - The Stay
   - The Curated Journey
   - The Concierge Journey
   - The Gathering
   - The Itinerary, for a trip I booked
   - Not sure yet

## Questions for Travefy

1. Can the form be reached at a Travefy-hosted address, or at a subdomain we point to them?
2. Can the bare domain's home page redirect to `www` while `/f/...` keeps working?
3. Which DNS records serve email, so we leave them alone and keep a copy before any change?

## Cutover checklist (once decided)

1. Save a full export of the current Route 53 records before touching anything.
2. Change only the website records the chosen option needs. No MX, SPF, DKIM or DMARC.
3. If the form moves on-site: set `NEXT_PUBLIC_INQUIRY_FORM_MODE=onsite` for Production in Netlify (or change the default in `site-info.ts` and update the test that guards it), turn on Form detection, and add the email notification.
4. Add the `/f/*` redirect for old links (options B and C).
5. Run `TESTING.md`, section "Form migration", from a phone.
6. Send a test email to `jennifer@` and confirm it arrives.

## Rollback

- Form only: remove the env var (or set it back to `travefy`) and redeploy. Clients are back on Travefy in about a minute.
- DNS: put back the saved records. Changes can take up to the record's TTL to undo, so lower TTLs a day ahead.
