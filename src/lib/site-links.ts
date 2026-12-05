/** The property website runs separately. Set NEXT_PUBLIC_PROPERTY_SITE_URL to its live address. */
export const PROPERTY_SITE_URL = (process.env.NEXT_PUBLIC_PROPERTY_SITE_URL || "http://localhost:3001").replace(/\/+$/, "");
