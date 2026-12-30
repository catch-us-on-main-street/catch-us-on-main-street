import type { ReactNode } from "react";
import { themeParks } from "./site-info";

// Pieces shared by the Services page and the four service pages, so both always say the same thing.

export function IncludesList({ items, tone = "light" }: { items: readonly string[]; tone?: "light" | "dark" }) {
  return (
    <ul className={`grid gap-3 text-base leading-7 font-light ${tone === "dark" ? "text-cream/85" : "text-espresso/80"}`}>
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className={tone === "dark" ? "text-cream/60" : "text-teal"}>
            ✦
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

export function NoteBox({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <p className="border border-espresso/10 bg-white/50 px-6 py-5 text-sm leading-7 font-light text-espresso/75 sm:px-8">
      {label && <span className="font-normal text-espresso">{label}</span>} {children}
    </p>
  );
}

/** Page 8 of the guide: why every theme park trip is a Concierge Journey. */
export function ThemeParks() {
  return (
    <section aria-labelledby="theme-parks-heading" className="bg-teal px-6 py-20 text-cream sm:py-24">
      <div className="mx-auto grid max-w-5xl gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-light tracking-airy text-cream/75 uppercase sm:text-xs">
            The Concierge Journey
          </p>
          <h2 id="theme-parks-heading" className="mt-6 font-display text-3xl leading-snug tracking-wide text-balance sm:text-4xl">
            {themeParks.title}
          </h2>
          <span aria-hidden className="mx-auto mt-8 block h-px w-16 bg-cream/50 md:mx-0" />
        </div>
        <div className="grid gap-6 leading-8 font-light text-cream/85">
          <p>{themeParks.intro}</p>
          <IncludesList items={themeParks.items} tone="dark" />
          <p>{themeParks.closing}</p>
        </div>
      </div>
    </section>
  );
}
