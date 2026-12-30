import { planningSteps } from "./site-info";

// Jennifer's five steps, shared by Home, The Process and Start Here so they always match.
export function ProcessSteps({ tone = "light" }: { tone?: "light" | "dark" }) {
  const dark = tone === "dark";
  return (
    <ol
      className={`grid gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x ${
        dark ? "lg:divide-cream/10" : "lg:divide-espresso/10"
      }`}
    >
      {planningSteps.map(({ title, body, youHave }, i) => (
        <li key={title} className="reveal text-center sm:last:col-span-2 lg:px-6 lg:last:col-span-1">
          <p className={`font-display text-5xl italic ${dark ? "text-cream/70" : "text-teal"}`}>
            {String(i + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-6 font-display text-xl tracking-wide">{title}</h3>
          <p className={`mx-auto mt-4 max-w-xs leading-7 font-light ${dark ? "text-cream/70" : "text-espresso/75"}`}>
            {body}
          </p>
          <p className={`mx-auto mt-4 max-w-xs leading-7 font-light ${dark ? "text-cream" : "text-teal"}`}>
            <span className="font-normal">You&apos;ll have:</span> {youHave}
          </p>
        </li>
      ))}
    </ol>
  );
}
