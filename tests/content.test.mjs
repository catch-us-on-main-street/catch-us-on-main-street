// Source checks for Jennifer's December 16, 2026 update. Fast, no build needed: `npm test`.
// Each test names the rule it protects, so a failure says what to fix.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => readFileSync(path.join(root, rel), "utf8");

function walk(dir) {
  return readdirSync(path.join(root, dir)).flatMap((name) => {
    const rel = path.join(dir, name);
    return statSync(path.join(root, rel)).isDirectory() ? walk(rel) : [rel];
  });
}

const sourceFiles = walk("app").filter((f) => /\.(tsx?|css)$/.test(f));
const siteFiles = [...sourceFiles, "tailwind.config.ts", "public/__forms.html"];

/** Every line in `files` that matches `pattern`, as "file:line: text". */
function findAll(files, pattern) {
  return files.flatMap((file) =>
    read(file)
      .split("\n")
      .flatMap((line, i) => (pattern.test(line) ? [`${file}:${i + 1}: ${line.trim()}`] : [])),
  );
}

test("colors: no goldenrod, mauve, or other golds and pinks", () => {
  const hits = findAll(
    siteFiles,
    /goldenrod|mauve|#?b8860b|#?b7849a|\b(amber|yellow|gold|pink|rose|fuchsia)-\d{2,3}\b/i,
  );
  assert.deepEqual(hits, [], "Gold and mauve are out (Dec 16). Use teal, espresso, or cream.");
});

test("colors: the Tailwind palette is exactly teal, espresso and cream", () => {
  const config = read("tailwind.config.ts");
  const colors = [...config.matchAll(/^\s+(\w+): "#[0-9A-Fa-f]{6}",$/gm)].map((m) => m[1]).sort();
  assert.deepEqual(colors, ["cream", "espresso", "teal"]);
  assert.match(config, /teal: "#0F4C5C"/);
  assert.match(config, /espresso: "#261E1B"/);
  assert.match(config, /cream: "#F5F2EF"/);
});

test("colors: no raw hex colors in components (use the brand tokens)", () => {
  const hits = findAll(
    sourceFiles.filter((f) => !f.endsWith(".css")),
    /(bg|text|border|outline|decoration|from|via|to)-\[#[0-9a-f]{3,8}\]/i,
  );
  assert.deepEqual(hits, []);
});

test("copy: retired names and phrases appear nowhere", () => {
  const hits = findAll(
    siteFiles,
    /full journey|milestone journey|main street experience|storyline trip|hotel only|\$400\b|trip design fee|consultation/i,
  );
  assert.deepEqual(hits, []);
});

test("copy: do-not-publish topics stay off the site", () => {
  const hits = findAll(
    sourceFiles,
    /commission|advisor of record|how suppliers pay|\$\d+ each additional day/i,
  );
  assert.deepEqual(hits, [], "No commission, supplier payment, or itemized add-on amounts.");
});

test("copy: no em dashes, and no spaced en dashes standing in for them", () => {
  assert.deepEqual(findAll(siteFiles, /—| – /), []);
});

test("pricing: every dollar figure lives in pricing.ts", () => {
  const hits = findAll(
    siteFiles.filter((f) => f !== path.join("app", "_components", "pricing.ts")),
    /\$\s?\d/,
  );
  assert.deepEqual(hits, [], "Move the amount into app/_components/pricing.ts and read it from there.");
});

test("pricing: amounts are whole dollars and the typical range is sensible", async () => {
  const { prices } = await import("../app/_components/pricing.ts");
  for (const [key, value] of Object.entries(prices)) {
    assert.ok(Number.isInteger(value) && value > 0, `${key} should be a positive whole number`);
  }
  assert.ok(prices.concierge < prices.conciergeTypicalHigh, "Concierge starting fee is below the top of its range");
});

test("testimonial: San Diego shows the trip, not a name", () => {
  const reviews = read("app/_components/site-info.ts").match(/export const reviews = \[([\s\S]*?)\n\];/)[1];
  assert.match(reviews, /trip: "20th Wedding Anniversary · San Diego"/);
  assert.doesNotMatch(reviews, /\b(name|author|by):/, "Reviews carry a quote and a trip only.");
});

test("logos: only her files 1, 2 and 3 are used", () => {
  assert.deepEqual(findAll(sourceFiles, /logo-white|\b[45]\.png/), []);
});

test("form: the site still sends clients to Travefy until the migration is agreed", () => {
  const info = read("app/_components/site-info.ts");
  assert.match(
    info,
    /NEXT_PUBLIC_INQUIRY_FORM_MODE === "onsite" \? "onsite" : "travefy"/,
    "Travefy must stay the default. Switch per deploy with NEXT_PUBLIC_INQUIRY_FORM_MODE instead.",
  );
  assert.match(info, /INQUIRY_FORM_URL =\s+"https:\/\/catchusonmainstreet\.com\/f\//);
});

test("form: every on-site form field is registered with Netlify", () => {
  const fieldsIn = (src) => new Set([...src.matchAll(/\bname="([\w-]+)"/g)].map((m) => m[1]));
  const component = fieldsIn(read("app/_components/inquiry-form.tsx"));
  component.delete("trip-inquiry");
  component.delete("form-name");
  const registered = fieldsIn(read("public/__forms.html").match(/<form name="trip-inquiry"[\s\S]*?<\/form>/)[0]);
  const missing = [...component].filter((f) => !registered.has(f));
  assert.deepEqual(missing, [], "Add these to the trip-inquiry form in public/__forms.html, or Netlify drops them.");
});

test("form: the Discovery Call link is only used on the thank-you screen", () => {
  const users = sourceFiles.filter((f) => read(f).includes("DISCOVERY_CALL_URL"));
  assert.deepEqual(users.sort(), [
    path.join("app", "_components", "inquiry-form.tsx"),
    path.join("app", "_components", "site-info.ts"),
  ]);
});
