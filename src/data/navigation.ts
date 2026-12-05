// Main menu shared by the main site and the property site. Each site passes the base address
// of the other one, so a link to its own pages stays relative ("/about") and a link to the
// other site is absolute ("https://…/about").

export type NavMenuItem = {
  label: string;
  description: string;
  href: string;
  /** Leads to the other site; shown with an outward arrow */
  external?: boolean;
  /** Short note shown after the label, e.g. "All property" */
  tag?: string;
};

export type NavMenu = {
  label: string;
  /** Overview page, linked as "View all" at the foot of the menu */
  href?: string;
  isNew?: boolean;
  columns?: 1 | 2;
  items: NavMenuItem[];
};

export type NavItem = { label: string; href: string; menu?: undefined } | { label: string; href?: undefined; menu: NavMenu };

type SiteBases = {
  /** Base address of the main site: "" on the main site itself */
  main: string;
  /** Base address of the property site: "" on the property site itself */
  property: string;
};

export function buildNavItems({ main, property }: SiteBases): NavItem[] {
  const financialServices = `${main}/financial-services`;
  const assetManagement = `${main}/asset-management`;
  const tradeFinance = `${main}/trade-finance`;

  return [
    { label: "Home", href: "/" },
    {
      label: "Financial Services",
      menu: {
        label: "Financial Services",
        href: financialServices,
        items: [
          { label: "Purchase Order Finance", description: "Fund suppliers to fulfil confirmed orders", href: `${financialServices}#purchase-order-finance` },
          { label: "Capital Raising", description: "Debt and equity for growth", href: `${financialServices}#capital-raising` },
          { label: "Investment Support", description: "Investor readiness and introductions", href: `${financialServices}#investment-support` },
          { label: "Corporate & Acquisition Finance", description: "Acquisitions, buy-outs and refinancing", href: `${financialServices}#corporate-acquisition-finance` }
        ]
      }
    },
    {
      label: "Asset Management",
      menu: {
        label: "Asset Management",
        href: assetManagement,
        items: [
          { label: "Asset & Portfolio Management", description: "Preserve, grow and optimise your holdings", href: `${assetManagement}#asset-portfolio-management` },
          { label: "Asset Structuring", description: "Holding structures that protect value", href: `${assetManagement}#asset-structuring` },
          { label: "Valuation, Recovery & Disposals", description: "Valuation, repatriation and managed exit", href: `${assetManagement}#valuation-recovery-disposals` },
          {
            label: "Real Estate",
            description: "Sales, lettings and property finance via Berkeley Square Real Estate",
            href: `${property}/`,
            external: true,
            tag: "All property"
          }
        ]
      }
    },
    {
      label: "Trade Finance",
      menu: {
        label: "Trade Finance",
        href: tradeFinance,
        isNew: true,
        columns: 2,
        items: [
          { label: "Import & Export Finance", description: "LCs, collections, guarantees, pre-export", href: `${tradeFinance}#import-export-finance` },
          { label: "Structured Commodity Finance", description: "Metals, minerals, energy, agri flows", href: `${tradeFinance}#structured-commodity-finance` },
          { label: "Receivables & Supply Chain Finance", description: "Release cash from the trade cycle", href: `${tradeFinance}#receivables-supply-chain-finance` },
          { label: "Working Capital Bridges", description: "Bridge supplier payment to collection", href: `${tradeFinance}#working-capital-bridges` },
          { label: "Asset Finance & ABL", description: "Funding against assets and inventory", href: `${tradeFinance}#asset-finance-abl` },
          { label: "Export Credit & Project Finance", description: "ECA-backed and project funding", href: `${tradeFinance}#export-credit-project-finance` }
        ]
      }
    },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" }
  ];
}
