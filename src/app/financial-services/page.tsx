import type { Metadata } from "next";
import { ServiceLanding, type ServiceEntry } from "@/components/sections/ServiceLanding";

export const metadata: Metadata = {
  title: "Financial Services",
  description:
    "Financial services from Berkeley Square Capital: purchase order finance, capital raising, investment support, and corporate and acquisition finance."
};

const services: ServiceEntry[] = [
  {
    id: "purchase-order-finance",
    title: "Purchase Order Finance",
    text: "Funding to pay your suppliers so you can fulfil confirmed customer orders, repaid when your customer settles the invoice.",
    use: "a distributor wins a large confirmed order but cannot pay its supplier upfront."
  },
  {
    id: "capital-raising",
    title: "Capital Raising",
    text: "Debt and equity for growth, from senior and mezzanine debt to growth equity, sourced from banks, funds and private investors.",
    use: "an established business funds expansion into a new market."
  },
  {
    id: "investment-support",
    title: "Investment Support",
    text: "Investor readiness and introductions: we help prepare the business plan, financial model and information pack, then introduce you to suitable investors.",
    use: "a founder prepares for a first institutional funding round."
  },
  {
    id: "corporate-acquisition-finance",
    title: "Corporate & Acquisition Finance",
    text: "Funding for acquisitions, management buy-outs and buy-ins, and refinancing of existing debt, structured around the business's cash flow and assets.",
    use: "a management team buys out the founding shareholders."
  }
];

const steps = [
  { title: "Initial review", text: "We look at the business, the funding need and the timetable to see what is achievable." },
  { title: "Structuring", text: "We shape the facility or raise around cash flow, security and the investors best suited to it." },
  { title: "Funder introduction", text: "We present the opportunity to the banks, funds and investors most likely to support it." },
  { title: "Execution", text: "We manage terms, due diligence and documentation through to completion." }
];

export default function FinancialServicesPage() {
  return (
    <ServiceLanding
      eyebrow="Financial Services"
      title="Funding for orders, growth and acquisitions."
      intro="We arrange the capital businesses need to fulfil orders, grow, bring in investors and complete acquisitions, working with banks, funds and private investors."
      servicesHeading="Four ways we fund businesses."
      services={services}
      steps={steps}
      ctaTitle="Planning a raise or an acquisition?"
      ctaText="Share the outline and our team will come back with how it could be funded."
      ctaLabel="Speak to the team"
      enquiryHref="/appointment?service=Financial%20services"
    />
  );
}
