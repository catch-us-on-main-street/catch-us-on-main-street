// Every dollar figure on the site lives here. Change a number and the Services page, the service
// pages, the FAQ, the inquiry form and the page descriptions all follow. `npm test` fails if a
// dollar amount is typed anywhere else in app/.
//
// From Jennifer's guide and email of December 2026. Effective January 4, 2027.

export const prices = {
  /** The Stay, planning fee. */
  stay: 200,
  /** The Stay is complimentary from this amount, before taxes, fees and flights, when they know the exact booking. */
  stayComplimentaryFrom: 4000,
  /** The Curated Journey, up to six travelers. */
  curated: 450,
  /** The Concierge Journey, starting fee. */
  concierge: 650,
  /** Top of the typical Concierge Journey range. */
  conciergeTypicalHigh: 1500,
  /** The Gathering: setup from the group leader, then an amount per room. */
  gatheringSetup: 250,
  gatheringPerRoom: 50,
  /** The Itinerary, for trips people booked themselves. */
  itinerary: 250,
  /** Partner perk: hotel credit, when available. Not a fee. */
  hotelCredit: 100,
} as const;

/** The worked examples under "Which one fits?". The totals follow the prices above. */
const exampleCabins = 24;
const exampleGathering = prices.gatheringSetup + exampleCabins * prices.gatheringPerRoom;
export const examples = {
  sailing: 7000,
  cabins: exampleCabins,
  gathering: exampleGathering,
  gatheringPerCabin: Math.round(exampleGathering / exampleCabins),
};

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
