import type { Metadata } from "next";
import Image from "next/image";
import { AppointmentForm } from "@/components/appointment/AppointmentForm";
import { SectionHeading } from "@/components/sections/SectionHeading";

export const metadata: Metadata = {
  title: "Book an Appointment",
  description: "Book an appointment with the Berkeley Square Capital team."
};

export default async function AppointmentPage({ searchParams }: { searchParams: Promise<{ service?: string | string[] }> }) {
  // Links such as /appointment?service=General%20consultation arrive with that service already chosen
  const { service } = await searchParams;
  return (
    <main className="pt-32 [html.light_&]:bg-[#F7F5F2] min-h-screen">
      <section className="container enquiry-layout pb-20">
        <div className="enquiry-intro">
          <SectionHeading as="h1"
            eyebrow="Book an appointment"
            title="Schedule a conversation with the team."
            description="Share a few details and we will be in touch to confirm a time that suits you."
          />
          <div className="enquiry-image">
            <Image src="/images/editorial/private-office.webp" alt="" fill sizes="(min-width: 768px) 34vw, 100vw" />
          </div>
        </div>
        <div className="enquiry-fields">
          <AppointmentForm defaultService={typeof service === "string" ? service : ""} />
        </div>
      </section>
    </main>
  );
}
