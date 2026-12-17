import type { ReactNode } from "react";
import { services } from "./site-info";

// Pieces shared by the Services page and the three service pages, so both always say the same thing.

export function IncludesList({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-3 text-base leading-7 font-light text-espresso/80">
      {items.map((item) => (
        <li key={item} className="flex gap-4">
          <span aria-hidden className="text-teal">
            ✦
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

// The three ways to book The Stay: complimentary, with selection help, and theme parks.
export function StayOptions() {
  return (
    <dl className="grid gap-px border border-espresso/10 bg-espresso/10 md:grid-cols-3">
      {services.stay.options.map(({ fee, title, body }) => (
        <div key={title} className="bg-white/70 px-6 py-8 text-center">
          <dt className="font-display text-3xl text-teal">{fee}</dt>
          <dd className="mt-4 leading-7 font-light text-espresso/80">
            <span className="font-normal text-espresso">{title}</span> {body}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export function NoteBox({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <p className="border border-espresso/10 bg-white/50 px-6 py-5 text-sm leading-7 font-light text-espresso/75 sm:px-8">
      {label && <span className="font-normal text-espresso">{label}</span>} {children}
    </p>
  );
}
