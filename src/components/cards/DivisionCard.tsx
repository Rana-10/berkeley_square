import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { divisions } from "@/data/company";

export function DivisionCards() {
  return (
    <div className="division-grid">
      {divisions.map(division => (
        <Link key={division.href} href={division.href} className="division-link">
          <div className="division-image">
            <Image src={division.image} alt="" fill unoptimized />
          </div>
          <div className="division-copy">
            <h3>{division.name}</h3>
            <p>{division.summary}</p>
            <span>Explore Services <ArrowUpRight size={16} aria-hidden="true" /></span>
          </div>
        </Link>
      ))}
    </div>
  );
}
