# Testing

Three levels: automated checks on every change, a short look in the browser on every change, and
the launch checks from Jennifer's December 2026 updates before anything goes live.

## 1. Automated (every change)

```bash
npm run check
```

That runs lint, the content tests, a production build, and the built-page tests. All must pass.

| Command | What it checks |
| --- | --- |
| `npm test` | Source rules, no build needed: no gold or mauve, only teal, espresso and cream in the palette, no retired service names or phrases, no commission talk, no em dashes, every dollar figure in `pricing.ts`, San Diego testimonial with no name, logos 1, 2 and 3 only, Travefy is the default form, on-site form fields registered with Netlify, Discovery Call link only on the thank-you screen. |
| `npm run test:build` | The built pages: "Catch Us on Main Street Travel Co." in every title, privacy and terms links in every footer, her policy codes on /policies, no em dashes, "I" not "we", every price on Services matches `pricing.ts`, Services follows her guide, the Discovery Call is 30 minutes, the guide PDF and add-on fees are not posted, Start Here links to Travefy, no Discovery Call link on any page, alt text on every image, every page in the sitemap, a sharing preview on every page, no gold in the shipped CSS. |
| `npm run check:form` | Her live Travefy form loads. Add other links to check, such as the one in her email signature: `npm run check:form -- "<link>"`. Needs the internet. |

When a test fails, its message says which rule and where. If a rule changes (for example, a new
service name), update the test in the same change.

## 2. In the browser (every change)

Check the changed pages at **390px** (phone), **768px** (tablet) and **1440px** (laptop):

- Nothing runs off the side or overlaps. No sideways scrolling.
- Every photo loads. No Disney logos, characters or castles in any photo.
- No gold or pink anywhere, including hover states. Hover each button and link once at 1440px.
- No teal text on espresso, and no espresso text on teal.
- On the homepage and footer, the cream logo is used; on cream pages, the teal one.

## 3. Launch checks (before going live)

From her December 16 update. Tick each on the deploy preview, then again on the live site.

| Check | How | Auto |
| --- | --- | --- |
| No gold or mauve on any page, phone and desktop | `npm run check`, then section 2 on every page | Partly |
| Domain: decided where the form lives before any DNS change | `docs/inquiry-form-migration.md`, agreed with Jennifer | No |
| Inquiry form: a test submitted from a phone, start to finish | Section 4 below | No |
| Existing links still work, including her email signature | `npm run check:form -- "<signature link>"`, then tap it on a phone | Partly |
| Fee question on the form matches the services | On-site form: automatic. Travefy form: she updates it (choices in the migration doc) | Partly |
| Discovery Call link shown only after submitting | `npm run test:build` | Yes |
| Privacy policy and terms in the footer | `npm run test:build`, then open both links | Yes |
| No em dashes, "I" never "we", "Travel Co." in every title | `npm run test:build` | Yes |
| Jennifer reviews the full draft | Send her the deploy preview link | No |

## 4. Form test (from a phone)

Use a real phone, not a resized browser. Use your own name and email, and write **TEST, please
ignore** in the message so she knows.

**Travefy form (today):**

1. Open the deploy preview, tap **Start Your Trip Inquiry**, then the button on Start Here.
2. The Travefy form opens. Fill every field, submit.
3. Confirm with Jennifer that the entry reached her Travefy account.
4. Tap the form link in her email signature. It opens the same form.

**On-site form (only once the migration is agreed):**

1. In Netlify, set `NEXT_PUBLIC_INQUIRY_FORM_MODE=onsite` for **Deploy Previews only**, and redeploy the preview.
2. On a phone, open the preview's Start Here page. Fill every field, choose a service, submit.
3. The thank-you screen appears. If `DISCOVERY_CALL_URL` is set, the booking button shows here and nowhere else.
4. In Netlify > Forms > `trip-inquiry`, the entry is there with every field filled.
5. The notification email arrives in her inbox.
6. Leave the hidden `company` field empty in normal use; Netlify marks entries that fill it as spam.
7. Remove the env var from Deploy Previews afterwards, unless the switch is going to production.
