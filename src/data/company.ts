import { Mail, MapPin, Phone } from "lucide-react";

export const company = {
  name: "Berkeley Square Capital",
  legalName: "BERKELEY SQUARE CAPITAL (LONDON) LTD",
  companyNumber: "09543407",
  shortName: "BSQ",
  tagline: "Your Global Partner in Real Estate & Finance",
  slogan:
    "A London firm serving private clients, investors and institutions worldwide.",
  establishedYear: 2015,
  phone: "+447930472993",
  phoneDisplay: "+44 7930 472993",
  email: "Info@bsqcap.com",
  // Company LinkedIn page, shown in the footer under the email
  // No company page yet: points to the CEO's profile until there is one
  linkedin: "https://www.linkedin.com/in/sardar-shafquat-khan-b36989201",
  whatsapp: "https://wa.me/447930472993",
  mapsLink:
    "https://www.google.com/maps/search/?api=1&query=Berkeley+Square+House,+Berkeley+Square,+London+W1J+6BD,+United+Kingdom",
  tradingAddress: "Berkeley Square House, Berkeley Square, London W1J 6BD, United Kingdom",
  registeredAddress: "85 Great Portland Street, First Floor, London, W1W 7LT",
  address: "Berkeley Square House, Berkeley Square, London W1J 6BD, United Kingdom",
  mapEmbed:
    "https://www.google.com/maps?q=Berkeley%20Square%20House,%20Berkeley%20Square,%20London%20W1J%206BD,%20United%20Kingdom&output=embed",

  globalHubs: [
    { country: "United Kingdom", city: "London (HQ)", flags: ["gb"] },
    { country: "United Arab Emirates", city: "Dubai", flags: ["ae"] },
    { country: "Saudi Arabia", city: "Riyadh", flags: ["sa"] },
    { country: "Oman", city: "Muscat", flags: ["om"] },
    { country: "Cyprus", city: "Limassol & Nicosia", flags: ["cy"] },
    { country: "Greece", city: "Athens", flags: ["gr"] },
    { country: "Spain", city: "Madrid & Marbella", flags: ["es"] },
    { country: "United States", city: "New York & Miami", flags: ["us"] },
    { country: "Far East Asia", city: "Singapore, Hong Kong & Tokyo", flags: ["sg", "hk", "jp"] },
    { country: "Pakistan", city: "Islamabad & Lahore", flags: ["pk"] }
  ],

  contactLinks: [
    { label: "Call Mayfair Office", href: "tel:+447930472993", icon: Phone },
    { label: "Email Mayfair Office", href: "mailto:Info@bsqcap.com", icon: Mail },
    {
      label: "Google Maps Location",
      href:
        "https://www.google.com/maps/search/?api=1&query=Berkeley+Square+House,+Berkeley+Square,+London+W1J+6BD,+United+Kingdom",
      icon: MapPin
    }
  ]
};
