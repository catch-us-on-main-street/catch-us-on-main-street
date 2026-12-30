// Shared business details, so the footer, homepage and Start Here page never drift apart.
// Prices live in pricing.ts.
import { examples, prices, usd } from "./pricing";

// ---------------------------------------------------------------------------------------------
// Trip inquiry form
//
// Clients use Jennifer's Travefy form today, at the address below on catchusonmainstreet.com.
// Moving inquiries to the on-site form (/start-here, posted to Netlify Forms) is still to be agreed
// with her, so the site sends people to Travefy until then. See docs/inquiry-form-migration.md.
//
//   "travefy": Start Here links to the Travefy form. This is the default.
//   "onsite":  Start Here shows the on-site form. Turn on for a single preview by setting the
//              Netlify environment variable NEXT_PUBLIC_INQUIRY_FORM_MODE=onsite for the
//              Deploy Previews context, or locally with `NEXT_PUBLIC_INQUIRY_FORM_MODE=onsite npm run dev`.
// ---------------------------------------------------------------------------------------------
export type InquiryFormMode = "travefy" | "onsite";
export const INQUIRY_FORM_MODE: InquiryFormMode =
  process.env.NEXT_PUBLIC_INQUIRY_FORM_MODE === "onsite" ? "onsite" : "travefy";

// Jennifer's Travefy Trip Inquiry Form. Returned 200 on December 17, 2026.
export const INQUIRY_FORM_URL =
  "https://catchusonmainstreet.com/f/6ws9rqwaqzuqra2uwxzcwqwfye4vpkzy4q";

// Her Discovery Call booking link. Shown only on the on-site form's thank-you screen, after someone
// submits, never anywhere else on the site. Leave empty until she sends it.
export const DISCOVERY_CALL_URL = "";

export const clientHours = [
  { label: "Client Hours", days: "Monday to Thursday", time: "9:30 AM to 2:30 PM CT" },
  { label: "Evening Calls", days: "Tuesday and Thursday", time: "7:00 to 8:00 PM CT" },
];

// The process, word for word from page 3 of Jennifer's guide.
export const planningSteps = [
  {
    title: "Understand",
    body: "Your form gives me the basics. On our Discovery Call, I learn your people, must-haves and budget.",
    youHave: "the right service and your exact fee",
  },
  {
    title: "Design",
    body: "I research, compare, and build your trip around what you told me.",
    youHave: "a custom proposal with up to three options, plus a clear recommendation: my top pick and why",
  },
  {
    title: "Refine",
    body: "You tell me what fits and what doesn't, and I adjust the plan.",
    youHave: "a final plan you feel good about",
  },
  {
    title: "Secure",
    body: "I book your trip, track your payments, and document your travel insurance choice.",
    youHave: "every confirmation in one place",
  },
  {
    title: "Support",
    body: "I get you ready to go, and I'm here if a booking goes wrong while you travel.",
    youHave: "someone in your corner",
  },
];

export const INQUIRY_HREF = "/start-here";
export const CONTACT_EMAIL = "catchusonmainstreet@gmail.com";

export const socials = {
  instagram: "https://www.instagram.com/catchusonmainstreet",
  // Flodesk signup page for the Travel Notes newsletter.
  newsletter: "https://lucky-frog-44433.myflodesk.com/bzq6dkqpcm",
  // TODO: add the Substack URL; the Resources page shows "Coming Soon" until it is set.
  substack: "",
};

// ---------------------------------------------------------------------------------------------
// Services, from pages 4 to 10 of Jennifer's How We Work Together guide (fees effective January 4,
// 2027). The Services page and the four service pages both read from here. The guide itself is not
// posted: she sends it once a Discovery Call is booked. Add-on fees stay off the site.
// ---------------------------------------------------------------------------------------------
type Service = {
  slug: string;
  name: string;
  fee: string;
  /** Page 4: the short version, in the four-way comparison. */
  glance: string;
  bestFor: string;
  glanceNote: string;
  /** Pages 5 to 9: the full version. */
  summary: string;
  feeNote?: string;
  designedFor?: string;
  includesLabel: string;
  includes: string[];
  notes: { label: string; body: string }[];
};

const stay = {
  slug: "the-stay",
  name: "The Stay",
  fee: usd(prices.stay),
  glance:
    "You know where. I find the right place. A Lookbook of up to three options, then I book your favorite.",
  bestFor: "Couples' getaways, friends' weekends, and family resort or cruise weeks",
  glanceNote: `Complimentary if you know exactly what to book and it's ${usd(prices.stayComplimentaryFrom)}+ before taxes, fees and flights`,
  summary:
    "You know where you want to go. I help you choose the right place and add partner perks when they're available.",
  designedFor:
    "Couples' getaways, friends' weekends and family resort weeks. One destination or one sailing, up to 7 nights.",
  includesLabel: "What You'll Receive",
  includes: [
    "A Lookbook: up to three hotels, resorts or ships, with my top pick and why",
    "Your hotel, resort or cruise, booked for you",
    "Payment and deadline tracking",
    "Price watch until your final payment",
    "Help with booking problems while you travel",
  ],
  notes: [
    {
      label: "Already know exactly what you want?",
      body: `The Stay is complimentary when you've chosen the exact hotel, resort or sailing and it costs ${usd(prices.stayComplimentaryFrom)} or more before taxes, fees and flights. Price watch comes with the ${usd(prices.stay)} planning fee.`,
    },
    {
      label: "Not included:",
      body: "Planning calls after your Discovery Call, dining, activities, private transfers, and a day-by-day itinerary.",
    },
  ],
} satisfies Service;

const curated = {
  slug: "the-curated-journey",
  name: "The Curated Journey",
  fee: usd(prices.curated),
  glance:
    "I design it. You make it your own. Stay and transfers booked, plus a day-by-day plan with dining and activity ideas.",
  bestFor: "Families and friends who want a plan. One destination or sailing, up to 7 nights.",
  glanceNote: "For up to six travelers",
  summary:
    "Bring your people. I'll bring the plan. For families and friends who want a plan and like making it their own.",
  designedFor:
    "One family or circle of friends, up to six travelers, sharing one plan. One destination or one sailing, up to 7 nights.",
  includesLabel: "What You'll Receive",
  includes: [
    "A custom proposal: your full trip design, with up to three places to stay, plus my top pick and why",
    "Your hotel, resort or cruise, plus transfers, booked for you",
    "A custom day-by-day itinerary",
    "Dining and activities suggested, with links and timing so you can book",
    "One planning call, plus one round of changes",
    "Price watch until your final payment",
    "Help with booking problems while you travel",
  ],
  notes: [],
} satisfies Service;

const concierge = {
  slug: "the-concierge-journey",
  name: "The Concierge Journey",
  fee: `From ${usd(prices.concierge)}`,
  glance:
    "I handle everything. You just show up. Your whole trip planned and booked, including dining and activity reservations.",
  bestFor: "Theme parks, milestones, multi-stop or custom international",
  glanceNote: `Most are ${usd(prices.concierge)} to ${usd(prices.conciergeTypicalHigh)}`,
  summary: "The trip your kids will still be talking about at their own weddings.",
  feeNote: `Most land between ${usd(prices.concierge)} and ${usd(prices.conciergeTypicalHigh)}. You'll have your exact fee before planning begins.`,
  designedFor: "Theme parks, milestone celebrations, several stops, and custom international trips.",
  includesLabel: "What You'll Receive",
  includes: [
    "A custom proposal: your full trip design, including where to go, with up to three options, plus my top pick and why",
    "Your stays, flights, and transfers, all booked for you",
    "Dining and activities booked for you, as soon as reservations open",
    "A custom day-by-day itinerary",
    "Three calls: kickoff, proposal review, and one before you leave",
    "Two rounds of changes",
    "Price watch until your final payment",
    "Text support while you travel, 8 AM to 8 PM local time, plus emergencies",
  ],
  notes: [],
} satisfies Service;

const gathering = {
  slug: "the-gathering",
  name: "The Gathering",
  fee: `${usd(prices.gatheringSetup)} + ${usd(prices.gatheringPerRoom)} per room`,
  glance:
    "I run the group. You enjoy the celebration. Rooms, payments and updates handled for every household.",
  bestFor: "Reunions and celebrations of 8 or more rooms",
  glanceNote: "Setup from the group leader, then per room",
  summary:
    "For 8 or more rooms on a cruise, at an all-inclusive resort, or on a guided tour. You get the reunion. You're not running the group chat.",
  feeNote: "Setup from the group leader, then per room.",
  includesLabel: "What Your Group Receives",
  includes: [
    "A custom proposal with up to three sailings or resorts for your group leader",
    "Group rates and perks, when available",
    "Room assignments, payment plans, and reminders for every household",
    "Group updates, so no one has to chase the family",
    "One group call to answer everyone's questions",
  ],
  notes: [
    {
      label: "One link for everyone.",
      body: "Your group's own trip website, with the schedule, what's included, payment dates, and answers to common questions. Share it once. Everyone's covered.",
    },
  ],
} satisfies Service;

export const services = { stay, curated, concierge, gathering };

/** The four services in the guide's order. Each has its own page. */
export const servicePages: readonly Service[] = [stay, curated, concierge, gathering];
export type ServiceSlug = (typeof services)[keyof typeof services]["slug"];

/** Page 4: true of every service. */
export const everyService =
  "Every service includes payment tracking, your digital trip app, and planning around food allergies, medical and mobility needs at no added charge.";

export const partnerPerks = [
  {
    title: "Luxury hotels & resorts",
    items: [
      "Daily breakfast for two",
      `${usd(prices.hotelCredit)} credit or amenity`,
      "Upgrade, if available",
      "Early check-in and late checkout, if available",
    ],
  },
  {
    title: "Boutique hotels",
    items: [
      `${usd(prices.hotelCredit)} credit toward dining, spa or activities`,
      "Upgrade, if available",
      "On stays of 2+ nights",
    ],
  },
  {
    title: "Hosted cruises",
    items: ["A host on board", "Private welcome reception", "A shore event or onboard credit"],
  },
];

/** Page 8. */
export const themeParks = {
  title: "Why Theme Parks Are a Concierge Journey",
  intro:
    "The best park days are planned long before you arrive. My planning fee covers the work that shapes your days:",
  items: [
    "Which park on which day, based on your kids' ages and must-dos",
    "A dining plan and ride strategy, with backups",
    "Breaks, nap times, and a pace your family can enjoy",
    "A new plan when something changes, even while you're there",
  ],
  closing:
    "Booking the hotel and tickets is the easy part. The strategy is what makes the trip. I've put it to work with my own three kids. I also make your dining and experience reservations, as early as the booking window allows, at no added charge.",
};

/** Page 10. The guide's "five friends, three rooms" example is left out: its total includes an add-on fee. */
export const whichFits = [
  {
    trip: `A family of four has picked their ship and sailing, ${usd(examples.sailing)}`,
    service: stay.name,
    fee: "Complimentary",
  },
  { trip: "A couple wants help choosing an all-inclusive in Jamaica", service: stay.name, fee: stay.fee },
  {
    trip: "A family of five wants a beach week in two rooms, with a plan for every day",
    service: curated.name,
    fee: curated.fee,
  },
  {
    trip: "A family's first theme park trip, with dining and experiences booked",
    service: concierge.name,
    fee: concierge.fee,
  },
  { trip: "Grandparents bringing three generations, five rooms", service: concierge.name, fee: concierge.fee },
  {
    trip: `A family reunion cruise with ${examples.cabins} cabins`,
    service: gathering.name,
    fee: `${usd(examples.gathering)}, about ${usd(examples.gatheringPerCabin)} a cabin`,
  },
];

/** One line on the Services page, for trips people booked themselves. It has no page of its own. */
export const itineraryLine = `The Itinerary is a day-by-day plan for a trip you booked yourself: ${usd(prices.itinerary)}, one destination, up to 7 days, with one planning call and one round of changes. You make the reservations with my plan in hand. Order at least 3 weeks before travel. Theme parks aren't included.`;

// Choices for "How much of the work would you like me to carry?" on the inquiry form.
// Jennifer's Travefy form should offer these same choices (see docs/inquiry-form-migration.md).
export const serviceChoices = [
  ...servicePages.map(({ name }) => name),
  "The Itinerary, for a trip I booked",
  "Not sure yet",
];

export const planningFeeFacts = [
  { term: "Why a fee?", body: "It covers the research, design and expertise that go into your trip." },
  { term: "When:", body: "paid before planning begins, separate from your trip cost, and non-refundable." },
  {
    term: "Your exact fee:",
    body: "you'll have it before planning begins.",
  },
];

// The two phrases in the moving banner on the homepage.
export const tickerPhrases = [
  "Your stay booked with perks, or your days planned with care",
  "Every detail handled, from first idea to welcome home",
];

// Real client words from the How We Work Together guide, quoted as written.
export const reviews = [
  {
    quote:
      "Jennifer was right there with us every step of the way. She stayed on top of everything, kept us informed, and made sure we were taken care of so we could actually enjoy our trip instead of stressing. That level of care and follow through is rare.",
    trip: "20th Wedding Anniversary · San Diego",
  },
  {
    quote:
      "I'm beyond impressed by all that you presented in the proposal. This is so well thought through and easy to navigate… thank you for all your work pulling this together to make it such a magical experience for our family.",
    trip: "Multigenerational Family Trip · Walt Disney World",
  },
  {
    quote: "Everything was A1 from the actual agenda to the communication regarding our trip.",
    trip: "Milestone Birthday Trip · Las Vegas",
  },
  {
    quote: "What a wonderful family trip! Everything was beautiful, organized, detailed, just perfect!",
    trip: "Grandparent Traveler · Walt Disney World",
  },
];

export const primaryNav = [
  { href: "/how-we-work", label: "The Process" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "About" },
  { href: "/resources", label: "Resources" },
  { href: "/start-here", label: "Start Here" },
];

// Footer-only links.
export const footerLinks = [
  { href: "/faq", label: "FAQ" },
  { href: "/partners", label: "Preferred Partners" },
  { href: "/policies", label: "Policies" },
];
