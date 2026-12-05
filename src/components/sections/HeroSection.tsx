import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { company } from "@/data/company";

export function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="home-title">
      <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="landing-image" />
      <div className="container landing-composition">
        <div className="landing-title">
          <h1 id="home-title">Berkeley Square <em>Capital</em></h1>
          <p>{company.tagline}.</p>
          <Link href="/appointment" className="landing-enquiry">
            Book an Appointment <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
