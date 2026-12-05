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
  const advisory = `${main}/advisory`;
  const assetManagement = `${main}/asset-management`;
  const tradeFinance = `${main}/trade-finance`;

  return [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    {
      label: "Advisory",
      menu: {
        label: "Advisory",
        href: advisory,
        columns: 2,
        items: [
          { label: "Investor Readiness", description: "Propositions investors can test", href: `${advisory}#investor-readiness` },
          { label: "Fundraising Documentation", description: "IMs, valuation, data room, SEIS and EIS", href: `${advisory}#fundraising-documentation` },
          { label: "Capital Introductions", description: "Investors, funders and strategic partners", href: `${advisory}#capital-introductions` },
          { label: "General Business Finance", description: "The right mix of debt and equity", href: `${advisory}#general-business-finance` },
          { label: "Trade Finance Access", description: "LCs, pre-export and commodity-backed facilities", href: `${advisory}#trade-finance-access` },
          { label: "Export Credit & Development Finance", description: "UK Export Finance and DFI support", href: `${advisory}#export-credit-development-finance` }
        ]
      }
    },
    {
      label: "Asset Management",
      menu: {
        label: "Asset Management",
        href: assetManagement,
        columns: 2,
        items: [
          { label: "Asset Oversight & Reporting", description: "Stewardship of businesses and real assets", href: `${assetManagement}#asset-oversight` },
          { label: "Asset Structuring", description: "Structures that protect and finance assets", href: `${assetManagement}#asset-structuring` },
          { label: "Natural Resources & Critical Minerals", description: "Mining finance with BSQ Energy", href: `${assetManagement}#natural-resources` },
          { label: "Co-Investment & Acquisitions", description: "Acquisitions alongside co-investors", href: `${assetManagement}#co-investment-acquisitions` },
          { label: "Special Situations", description: "Distressed and stalled assets", href: `${assetManagement}#special-situations` },
          { label: "Valuation, Recovery & Disposals", description: "Valuation, repatriation and managed exit", href: `${assetManagement}#valuation-disposals` },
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
    { label: "Contact", href: "/contact" }
  ];
}
