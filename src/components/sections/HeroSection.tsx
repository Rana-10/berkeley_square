import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export function HeroSection() {
  return (
    <section className="landing-hero" aria-labelledby="home-title">
      <Image src="/images/editorial/mayfair.webp" alt="" fill sizes="100vw" priority className="landing-image" />
      <div className="container landing-composition">
        <div className="landing-title">
          <p className="landing-eyebrow">Local expertise. Global reach.</p>
          <h1 id="home-title">Berkeley Square <em>Capital</em></h1>
          <p className="landing-lead">Your global partner in finance, trade and asset management.</p>
          <p className="landing-intro">
            Funding, trade finance and asset management for individuals, families and businesses with a global outlook, from our office on Berkeley Square.
          </p>
          <div className="landing-actions">
            <a href="#services" className="landing-enquiry">
              Explore our services <ArrowRight size={18} aria-hidden="true" />
            </a>
            <Link href="/trade-finance" className="landing-secondary">
              Trade Finance
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
