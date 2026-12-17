// Every dollar figure on the site lives here. Change a number and the Services page, the service
// pages, the FAQ, the inquiry form and the page descriptions all follow. `npm test` fails if a
// dollar amount is typed anywhere else in app/.
//
// Approved by Jennifer on December 16, 2026. She may adjust them after her planning fee training.

export const prices = {
  /** The Concierge Journey, starting fee. */
  concierge: 650,
  /** Top of the typical Concierge Journey range ("most land between $650 and $1,500"). */
  conciergeTypicalHigh: 1500,
  /** The Stay with selection help: up to three options compared, one recommended. */
  stayWithHelp: 200,
  /** The Stay for Walt Disney World, Disneyland and Universal vacations. */
  stayThemePark: 200,
  /** The Stay is complimentary for cruise, all-inclusive and resort vacations of this amount or more. */
  stayComplimentaryFrom: 5000,
  /** The Itinerary, added to any Stay. */
  itinerary: 250,
} as const;

/** $1,500 style. Fixed to en-US so the server and the browser always agree. */
export function usd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

// Overall trip budget choices on the inquiry form. These are the family's trip budget, not fees,
// but they are dollar figures, so they live here too.
export const tripBudgets = [
  `Under ${usd(5000)}`,
  `${usd(5000)} to ${usd(10000)}`,
  `${usd(10000)} to ${usd(20000)}`,
  `${usd(20000)} or more`,
  "Not sure yet",
];
