/** The main Berkeley Square Capital website runs separately. Set NEXT_PUBLIC_MAIN_SITE_URL to its live address. */
export const MAIN_SITE_URL = (process.env.NEXT_PUBLIC_MAIN_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");
