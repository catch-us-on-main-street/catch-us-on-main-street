// Checks on the built pages, as visitors receive them. Run after `npm run build`: `npm run test:build`.
// These cover the launch checks in Jennifer's December 16, 2026 update that only show up once
// the pages are rendered: titles, footer links, prices, wording, the form, and the final CSS.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { examples, prices, usd } from "../app/_components/pricing.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const appDir = path.join(root, ".next", "server", "app");

if (!existsSync(appDir)) {
  throw new Error("No build found. Run `npm run build` first.");
}

function walk(dir, ext) {
  return readdirSync(dir).flatMap((name) => {
    const full = path.join(dir, name);
    return statSync(full).isDirectory() ? walk(full, ext) : full.endsWith(ext) ? [full] : [];
  });
}

// Every public page: skip Next's own error shells.
const pages = walk(appDir, ".html")
  .filter((f) => !/_global-error|_not-found/.test(f))
  .map((file) => {
    const route = "/" + path.relative(appDir, file).replace(/\.html$/, "").replace(/^index$/, "");
    return { route, html: readFileSync(file, "utf8") };
  });

const decode = (s) =>
  s
    .replace(/&amp;/g, "&")
    .replace(/&#x27;|&#39;|&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&ldquo;|&rdquo;/g, '"')
    .replace(/&nbsp;/g, " ")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">");

/** What a visitor reads: the body without scripts, styles, or markup. */
function visibleText(html, { dropQuotes = false } = {}) {
  let body = html.slice(html.indexOf("<body"));
  body = body.replace(/<(script|style|template)[\s\S]*?<\/\1>/g, " ");
  if (dropQuotes) body = body.replace(/<blockquote[\s\S]*?<\/blockquote>/g, " ");
  return decode(body.replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ");
}

const page = (route) => {
  const found = pages.find((p) => p.route === route);
  assert.ok(found, `${route} was not built`);
  return found.html;
};

test("the build has every page", () => {
  const routes = pages.map((p) => p.route).sort();
  for (const r of ["/", "/about", "/faq", "/how-we-work", "/policies", "/services", "/start-here",
    "/services/the-stay", "/services/the-curated-journey", "/services/the-concierge-journey", "/services/the-gathering"]) {
    assert.ok(routes.includes(r), `missing ${r}`);
  }
});

test("titles: the full name with Travel Co. on every page", () => {
  for (const { route, html } of pages) {
    const title = decode(html.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
    assert.match(title, /Catch Us on Main Street Travel Co\./, `${route}: "${title}"`);
  }
});

test("footer: privacy policy and terms on every page", () => {
  for (const { route, html } of pages) {
    const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
    assert.match(footer, /href="\/policies#privacy"/, `${route}: no privacy link`);
    assert.match(footer, /href="\/policies#terms"/, `${route}: no terms link`);
  }
});

test("policies page loads her Travel Industry Solutions terms and privacy codes", () => {
  const html = page("/policies");
  for (const id of ["terms", "privacy"]) {
    assert.match(html, new RegExp(`id="${id}"`), `no #${id} section`);
  }
  assert.match(html, /sSEmTSXWPREW3M/, "terms code");
  assert.match(html, /aA3eTSXWPTJXIf/, "privacy code");
});

test("wording: no em dashes on any page", () => {
  for (const { route, html } of pages) {
    assert.doesNotMatch(visibleText(html), /—/, route);
  }
});

test("wording: retired names, phrases and topics are not shown", () => {
  const banned =
    /full journey|milestone journey|main street experience|storyline trip|hotel only|\$400\b|trip design fee|consultation|commission|advisor of record/i;
  for (const { route, html } of pages) {
    assert.doesNotMatch(visibleText(html), banned, route);
  }
});

// "I," never "we." These are the only first-person-plural phrases allowed: her headline
// "How We Work Together" (the guide's name), you-and-me phrases like "our first call", and her own
// family in her story. Client quotes are left out, since they are quoted as written.
const allowedWe = [
  /how we work together/gi,
  /how we'll work together/gi,
  /how we can work together/gi,
  /catch us on main street/gi,
  /our (first call|discovery call)/gi,
  /then we talk about where to next/gi,
  /our home base|our (own|three kids|children)|our family's/gi,
  /plan our own/gi,
  // FAQ questions, asked in the family's voice.
  /should we start planning/gi,
];
test("wording: the business speaks as I, not we", () => {
  const hits = pages.flatMap(({ route, html }) => {
    let text = visibleText(html, { dropQuotes: true });
    for (const ok of allowedWe) text = text.replace(ok, " ");
    return [...text.matchAll(/.{0,40}\b(we|we're|we've|we'll|our|ours|us)\b.{0,40}/gi)].map((m) => `${route}: ${m[0]}`);
  });
  assert.deepEqual(hits, [], 'Rewrite in the first person ("I"), or add a phrase to allowedWe if it is the client speaking.');
});

test("services: every price on the page comes from pricing.ts", () => {
  const text = visibleText(page("/services"));
  for (const [key, amount] of Object.entries(prices)) {
    assert.ok(text.includes(usd(amount)), `${key} (${usd(amount)}) is not on the Services page`);
  }
  // A dollar figure on the page that pricing.ts doesn't know about means a price was typed by hand.
  const known = new Set([...Object.values(prices), ...Object.values(examples)].map(usd));
  const shown = [...text.matchAll(/\$\d+(?:,\d{3})*/g)].map((m) => m[0]);
  assert.deepEqual(shown.filter((s) => !known.has(s)), []);
});

test("services: the page follows her copy", () => {
  const text = visibleText(page("/services"));
  for (const line of [
    "Four Ways to Work Together",
    "The only question is how much you want me to carry.",
    "The Stay",
    `it costs ${usd(prices.stayComplimentaryFrom)} or more before taxes, fees and flights`,
    "The Curated Journey",
    "up to six travelers",
    `From ${usd(prices.concierge)}`,
    "Why Theme Parks Are a Concierge Journey",
    "The Gathering",
    `${usd(prices.gatheringSetup)} + ${usd(prices.gatheringPerRoom)} per room`,
    "Which One Fits?",
    "Already booked your trip?",
    "Theme parks aren't included.",
    "How Planning Fees Work",
    "complimentary 30-minute Discovery Call",
    "Start Your Trip Inquiry",
  ]) {
    assert.ok(text.includes(line), `missing: ${line}`);
  }
});

test("Discovery Call is 30 minutes everywhere", () => {
  for (const { route, html } of pages) {
    assert.doesNotMatch(visibleText(html), /\b(15|fifteen)[- ]minute/i, route);
  }
});

test("the guide is not posted, linked or offered (Jennifer sends it once a call is booked)", () => {
  assert.deepEqual(readdirSync(path.join(root, "public")).filter((f) => /\.pdf$/i.test(f)), []);
  for (const { route, html } of pages) {
    assert.doesNotMatch(html, /\.pdf|guide-request|(get|download) the guide/i, route);
  }
});

test("add-on fees stay off the site", () => {
  const banned = /\$75\b|\$150\b|\$550\b|per extra room|extra round of changes|short-notice/i;
  for (const { route, html } of pages) {
    assert.doesNotMatch(visibleText(html), banned, route);
  }
});

test("process: her five steps, in order, wherever the process appears", () => {
  for (const route of ["/", "/how-we-work", "/start-here"]) {
    const steps = [...page(route).matchAll(/<h3[^>]*>(Understand|Design|Refine|Secure|Support)<\/h3>/g)].map((m) => m[1]);
    assert.deepEqual(steps, ["Understand", "Design", "Refine", "Secure", "Support"], route);
    assert.doesNotMatch(visibleText(page(route)), /Share Your Trip|Thoughtful Planning|Travel With Ease/, route);
  }
});

test("about: her note, with Why Main Street", () => {
  const text = visibleText(page("/about"));
  assert.ok(text.includes("You're the one who plans everything for everybody."));
  assert.ok(text.includes("Why Main Street?"));
});

test("buttons: links to the inquiry page all say Start Your Trip Inquiry", () => {
  for (const { route, html } of pages) {
    assert.doesNotMatch(visibleText(html), /Start Planning|Start Your Trip(?! Inquiry)/, route);
  }
});

test("testimonial: San Diego is shown by trip, with no name", () => {
  const text = visibleText(page("/services"));
  assert.ok(text.includes("20th Wedding Anniversary · San Diego"));
});

test("form: Start Here sends clients to the Travefy form by default", () => {
  const html = page("/start-here");
  const mode = process.env.NEXT_PUBLIC_INQUIRY_FORM_MODE === "onsite" ? "onsite" : "travefy";
  if (mode === "travefy") {
    assert.match(html, /href="https:\/\/catchusonmainstreet\.com\/f\/[a-z0-9]+"/);
    assert.doesNotMatch(html, /<form[^>]*name="trip-inquiry"/);
  } else {
    assert.match(html, /<form[^>]*name="trip-inquiry"/);
  }
});

test("form: the Discovery Call link is never on a page before someone submits", () => {
  for (const { route, html } of pages) {
    assert.doesNotMatch(html, /Book Your Discovery Call/, route);
  }
});

test("sitemap: lists every page except Coming Soon ones", () => {
  const xml = readFileSync(path.join(appDir, "sitemap.xml.body"), "utf8");
  const listed = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname).sort();
  const expected = pages.map((p) => p.route).filter((r) => r !== "/partners").sort();
  assert.deepEqual(listed, expected, "Add new pages to app/sitemap.ts.");
  assert.match(readFileSync(path.join(appDir, "robots.txt.body"), "utf8"), /Sitemap: https:\/\/\S+\/sitemap\.xml/);
});

test("sharing previews: every page has its own title, description, address and an image", () => {
  for (const { route, html } of pages) {
    const tag = (key) => decode(html.match(new RegExp(`<meta (?:property|name)="${key}" content="([^"]*)"`))?.[1] ?? "");
    assert.equal(tag("og:title"), decode(html.match(/<title>([\s\S]*?)<\/title>/)[1]), `${route}: og:title`);
    assert.ok(tag("description"), `${route}: description`);
    assert.equal(tag("og:description"), tag("description"), `${route}: og:description`);
    assert.equal(new URL(tag("og:url")).pathname, route, `${route}: og:url`);
    assert.match(tag("og:image"), /^https:\/\/\S+opengraph-image/, `${route}: og:image`);
    assert.ok(tag("og:image:alt"), `${route}: og:image:alt`);
    assert.equal(tag("twitter:card"), "summary_large_image", `${route}: twitter:card`);
    const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
    assert.ok(canonical && new URL(canonical).pathname === route, `${route}: canonical ${canonical}`);
  }
});

test("images: every image has alt text", () => {
  for (const { route, html } of pages) {
    const missing = [...html.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]).filter((tag) => !/\balt="/.test(tag));
    assert.deepEqual(missing, [], route);
  }
});

test("colors: the shipped CSS has no goldenrod or mauve", () => {
  const css = walk(path.join(root, ".next", "static"), ".css").map((f) => readFileSync(f, "utf8")).join("\n");
  assert.ok(css.length > 0, "no CSS found");
  assert.doesNotMatch(css, /goldenrod|b8860b|b7849a|mauve/i);
});
