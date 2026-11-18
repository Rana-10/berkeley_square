import { PropertyStatus } from "@/schema/property.enums";

/**
 * The five property journeys shown in the Property menu and on the listings pages.
 * Buying and Renting list live properties; Selling, Letting and Mortgages are services with an enquiry route.
 * Copy is descriptive only: no figures, fees or timescales until the client approves them.
 */
export type PropertyJourneySlug = "selling" | "buying" | "letting" | "renting" | "mortgages";

type JourneyBase = {
  slug: PropertyJourneySlug;
  label: string;
  href: string;
  /** One line used in the menu and the category bar */
  menuDescription: string;
  eyebrow: string;
  title: string;
  description: string;
  metaTitle: string;
  metaDescription: string;
};

export type ListingJourney = JourneyBase & {
  kind: "listings";
  /** Which listing statuses belong to this journey */
  statuses: PropertyStatus[];
  emptyTitle: string;
  emptyText: string;
  closing: { title: string; description: string };
};

export type ServiceJourney = JourneyBase & {
  kind: "service";
  steps: { title: string; text: string }[];
  includes: string[];
  primaryAction: { label: string; href: string };
  secondaryAction: { label: string; href: string };
  /** A prominent band under the title that puts getting in touch first */
  contactHighlight?: { title: string; text: string };
};

export type PropertyJourney = ListingJourney | ServiceJourney;

export const propertyJourneys: PropertyJourney[] = [
  {
    kind: "service",
    slug: "selling",
    label: "Selling",
    href: "/property/selling",
    menuDescription: "Sell your property with us",
    eyebrow: "Property · Selling",
    title: "Selling your property.",
    description:
      "From the first valuation to completion, we prepare, present and manage the sale of your property, with one team keeping you informed at every stage.",
    metaTitle: "Selling a Property",
    metaDescription: "Sell your property with Berkeley Square Capital, from valuation and marketing to completion.",
    steps: [
      { title: "Valuation and advice", text: "We assess the property and the market, and agree the right price and approach with you." },
      { title: "Preparation and marketing", text: "We prepare the listing, photography and materials, and present the property to suitable buyers." },
      { title: "Viewings and offers", text: "We arrange viewings, check each buyer's position and negotiate offers on your behalf." },
      { title: "Sale to completion", text: "We work with solicitors and all parties to keep the sale moving through to completion." }
    ],
    includes: ["Market appraisal", "Marketing and presentation", "Buyer qualification", "Offer negotiation", "Sales progression"],
    primaryAction: { label: "Book an appointment", href: "/appointment?service=Property" },
    secondaryAction: { label: "Contact us", href: "/contact" },
    contactHighlight: {
      title: "Thinking of selling? Speak to our team.",
      text: "For further details, book an appointment or contact us and our team will reach out to you."
    }
  },
  {
    kind: "listings",
    slug: "buying",
    label: "Buying",
    href: "/property/buying",
    menuDescription: "Properties for sale",
    eyebrow: "Property · Buying",
    title: "Properties for sale.",
    description:
      "Browse properties currently available to buy. If you cannot see the right property, tell us what you are looking for and we will search on your behalf.",
    metaTitle: "Properties for Sale",
    metaDescription: "Browse properties for sale through Berkeley Square Capital.",
    statuses: [PropertyStatus.AVAILABLE, PropertyStatus.AVAILABLE_FOR_SALE],
    emptyTitle: "New properties for sale coming soon",
    emptyText: "Tell us what you are looking for and our team will be in touch with suitable opportunities, including off-market properties.",
    closing: {
      title: "Looking for something specific?",
      description: "Share your brief and our team will search for properties that match it, including opportunities not listed here."
    }
  },
  {
    kind: "service",
    slug: "letting",
    label: "Letting",
    href: "/property/letting",
    menuDescription: "Let your property with us",
    eyebrow: "Property · Letting",
    title: "Letting your property.",
    description:
      "We find and reference tenants, set up the tenancy and, if you wish, manage the property day to day, so your investment is looked after.",
    metaTitle: "Letting a Property",
    metaDescription: "Let your property with Berkeley Square Capital, from finding tenants to ongoing management.",
    steps: [
      { title: "Rental appraisal", text: "We advise on the achievable rent and what the property needs before it is marketed." },
      { title: "Finding a tenant", text: "We market the property, arrange viewings and reference applicants before you decide." },
      { title: "Setting up the tenancy", text: "We prepare the tenancy paperwork and handle the move-in." },
      { title: "Ongoing management", text: "We collect rent, coordinate maintenance and stay the tenant's point of contact, if you choose full management." }
    ],
    includes: ["Rental appraisal", "Tenant sourcing and referencing", "Tenancy set-up", "Rent collection", "Maintenance coordination"],
    primaryAction: { label: "Book an appointment", href: "/appointment?service=Property" },
    secondaryAction: { label: "Contact us", href: "/contact" },
    contactHighlight: {
      title: "Thinking of letting? Speak to our team.",
      text: "For further details, book an appointment or contact us and our team will reach out to you."
    }
  },
  {
    kind: "listings",
    slug: "renting",
    label: "Renting",
    href: "/property/renting",
    menuDescription: "Properties to rent",
    eyebrow: "Property · Renting",
    title: "Properties to rent.",
    description:
      "Browse properties currently available to rent. If nothing suits yet, tell us what you need and we will let you know when the right property becomes available.",
    metaTitle: "Properties to Rent",
    metaDescription: "Browse properties to rent through Berkeley Square Capital.",
    statuses: [PropertyStatus.AVAILABLE_FOR_RENT],
    emptyTitle: "New rental properties coming soon",
    emptyText: "Tell us what you are looking for and our team will be in touch when a suitable property becomes available.",
    closing: {
      title: "Not found the right home yet?",
      description: "Share what you need, including area, size and move-in date, and we will contact you when a match becomes available."
    }
  },
  {
    kind: "service",
    slug: "mortgages",
    label: "Mortgages",
    href: "/property/mortgages",
    menuDescription: "Finance for your purchase",
    eyebrow: "Property · Mortgages",
    title: "Finance for your property.",
    description:
      "Our finance team helps you fund a purchase or refinance a property you already own, and works alongside our property team so the finance and the transaction move together.",
    metaTitle: "Property Mortgages and Finance",
    metaDescription: "Speak to Berkeley Square Capital about finance for buying or refinancing a property.",
    steps: [
      { title: "Tell us your plans", text: "Share the property, the amount you need and your timescale." },
      { title: "Indicative terms", text: "We review your requirements and come back with indicative terms." },
      { title: "Application and valuation", text: "We guide you through the application, valuation and due diligence." },
      { title: "Completion", text: "Funds are released and the purchase or refinance completes." }
    ],
    includes: ["Purchase finance", "Refinancing", "Bridging finance", "Development finance", "Commercial property finance"],
    primaryAction: { label: "Start an application", href: "/loan-application" },
    secondaryAction: { label: "View financial services", href: "/loans" }
  }
];

export function getPropertyJourney(slug: PropertyJourneySlug) {
  const journey = propertyJourneys.find((item) => item.slug === slug);
  if (!journey) throw new Error(`Unknown property journey: ${slug}`);
  return journey;
}
