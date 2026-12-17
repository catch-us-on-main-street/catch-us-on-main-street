// Is Jennifer's live inquiry form reachable? `npm run check:form`, or add links to check too:
//   npm run check:form -- "https://link-from-her-email-signature"
// Read-only: it loads each page with GET and never submits anything.
import { readFileSync } from "node:fs";

const info = readFileSync(new URL("../app/_components/site-info.ts", import.meta.url), "utf8");
const formUrl = info.match(/INQUIRY_FORM_URL =\s+"([^"]+)"/)?.[1];
const urls = [formUrl, ...process.argv.slice(2)].filter(Boolean);

let failed = false;
for (const url of urls) {
  try {
    const res = await fetch(url, { redirect: "follow", headers: { "User-Agent": "site-link-check" } });
    const html = await res.text();
    const looksLikeForm = /<form|<input|travefy/i.test(html);
    const ok = res.ok && looksLikeForm;
    failed ||= !ok;
    console.log(`${ok ? "OK  " : "FAIL"} ${res.status} ${url}${res.redirected ? ` -> ${res.url}` : ""}${res.ok && !looksLikeForm ? " (loaded, but no form found)" : ""}`);
  } catch (err) {
    failed = true;
    console.log(`FAIL ${url}: ${err.message}`);
  }
}
process.exit(failed ? 1 : 0);
