// Shared business details, so the footer, homepage and Start Here page never drift apart.
// Prices live in pricing.ts.
import { prices, usd } from "./pricing";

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

export const planningSteps = [
  {
    title: "Share Your Trip",
    body: "Complete the inquiry form with your travelers, dates, and the experience you're dreaming of.",
  },
  {
    title: "Discovery Call",
    body: "A complimentary 15-minute call to talk through your family's needs and priorities, and the service that fits.",
  },
  {
    title: "Thoughtful Planning",
    body: "Once confirmed, your journey is designed around your family, with every detail handled for you.",
  },
  {
    title: "Travel With Ease",
    body: "Your final itinerary and documents arrive before you go, so all that's left is to enjoy the trip.",
  },
];

export const INQUIRY_HREF = "/start-here";
export const GUIDE_PDF = "/how-we-work-together-guide.pdf";
export const CONTACT_EMAIL = "catchusonmainstreet@gmail.com";

export const socials = {
  instagram: "https://www.instagram.com/catchusonmainstreet",
  // Flodesk signup page for the Travel Notes newsletter.
  newsletter: "https://lucky-frog-44433.myflodesk.com/bzq6dkqpcm",
  // TODO: add the Substack URL; the Resources page shows "Coming Soon" until it is set.
  substack: "",
};

// ---------------------------------------------------------------------------------------------
// Services, word for word from Jennifer's December 16, 2026 update. The Services page and the three
// service pages both read from here.
// ---------------------------------------------------------------------------------------------
export const services = {
  concierge: {
    slug: "the-concierge-journey",
    name: "The Concierge Journey",
    label: "Signature service",
    fee: `Starting at ${usd(prices.concierge)}`,
    summary:
      "Every detail designed and secured, from first idea to welcome home. For the trip you would rather enjoy than plan.",
    bestFor:
      "milestone celebrations, multigenerational trips, international and multi-stop journeys, and Disney trips with must-have experiences",
    includes: [
      "A 45-minute Planning Kickoff Call on your dates, priorities and must-dos",
      "Three curated destination and stay options",
      "Booking of your stay, flights and transfers",
      "Hard-to-get experiences secured the moment booking opens",
      "A day-by-day itinerary built around your group",
      "Two rounds of changes and a pre-departure call",
      "Text support while you travel, 8 AM to 8 PM local, plus emergencies",
    ],
  },
  stay: {
    slug: "the-stay",
    name: "The Stay",
    fee: `Complimentary or ${usd(prices.stayWithHelp)}`,
    summary:
      "You choose the ship, sailing or resort. I book it, add every perk I can, and stay in your corner until you're home.",
    options: [
      {
        fee: "Complimentary",
        title: "You know exactly what you want.",
        body: `Cruise, all-inclusive and resort vacations of ${usd(prices.stayComplimentaryFrom)} or more, including Disney Cruise Line®, Aulani and Adventures by Disney®.`,
      },
      {
        fee: usd(prices.stayWithHelp),
        title: "With selection help.",
        body: "You know the kind of trip. I compare up to three options side by side, recommend one, and book your pick.",
      },
      {
        fee: usd(prices.stayThemePark),
        title: "Disney and theme park vacations.",
        body: "Walt Disney World® Resort, Disneyland® Resort and Universal. Your hotel and park tickets, booked and tracked through final payment.",
      },
    ],
    includes: [
      "VIP perks at partner hotels, subject to availability",
      "Payment and deadline tracking",
      "Advocacy if anything changes before you go",
    ],
    notIncluded:
      "dining, Lightning Lane or a day-by-day plan. Add The Itinerary, or choose The Concierge Journey.",
  },
  itinerary: {
    slug: "the-itinerary",
    name: "The Itinerary",
    label: "Add to any Stay",
    fee: usd(prices.itinerary),
    summary: "Your trip is booked. Now let's make it unforgettable.",
    includes: [
      "A 30-minute planning call on your group, pace and must-dos",
      "A day-by-day plan in your digital trip app",
      "A booking-day game plan: what opens when, what to book first, and your backups",
      "Planning around food allergies, medical needs and nap schedules",
      "One round of changes",
    ],
    note: "You make the reservations, with my plan in hand. One destination, up to 5 days. Order at least 3 weeks before travel, or 75 days for Disney and theme parks.",
  },
  groups: {
    name: "Group Trips and Family Reunions",
    label: "Custom proposal",
    summary:
      "Cruises, all-inclusive resorts and guided tours for reunions, milestone celebrations and friends traveling together. Rooming, payment plans and family communication, handled.",
  },
};

// The three services with their own page, in the order the Services page shows them.
export const servicePages = [services.concierge, services.stay, services.itinerary];
export type ServiceSlug = (typeof servicePages)[number]["slug"];

// Choices for "How much of the work would you like me to carry?" on the inquiry form.
// Jennifer's Travefy form should offer these same choices (see docs/inquiry-form-migration.md).
export const serviceChoices = [
  services.concierge.name,
  services.stay.name,
  `${services.stay.name} plus ${services.itinerary.name}`,
  "A group trip or family reunion",
  "Not sure yet",
];

export const planningFeeFacts = [
  { term: "Why a fee?", body: "It covers the research, design and expertise that go into your trip." },
  { term: "When:", body: "paid before planning begins, separate from your trip cost, and non-refundable." },
  {
    term: "What moves it:",
    body: "extra households, extra hotel stops, custom international itineraries and short-notice planning.",
  },
  {
    term: "Typical range:",
    body: `most Concierge Journeys land between ${usd(prices.concierge)} and ${usd(prices.conciergeTypicalHigh)}.`,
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
