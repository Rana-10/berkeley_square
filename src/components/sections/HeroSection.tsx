import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { company, divisions } from "@/data/company";

export function HeroSection() {
  return (
    <>
      <section className="estate-hero" aria-labelledby="home-title">
        <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="estate-image" />
        <div className="container estate-composition">
          <div className="estate-title">
            <h1 id="home-title">Berkeley Square <em>Capital</em></h1>
            <p>{company.tagline}.</p>
            <Link href="/appointment" className="estate-enquiry">
              Book an Appointment <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
      <nav className="estate-directory" aria-label="Specialist divisions">
        <ul className="container">
          {divisions.map(division => (
            <li key={division.href}>
              <Link href={division.href}>
                <span>{division.name}</span>
                <ArrowUpRight size={19} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
