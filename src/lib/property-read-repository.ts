import { getPgPool } from "@/lib/postgres";
import { propertyMarketAliases, type PropertyMarketOption } from "@/lib/property-markets";
import { PropertyMediaType, PropertyStatus } from "@/schema/property.enums";

export type PropertyReadModel = {
  id: number;
  title: string;
  price: string;
  currency: string;
  status: PropertyStatus;
  property_type: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  full_description: string;
  amenities: string[] | null;
  created_at: Date;
  location: PropertyLocationReadModel | null;
  media: PropertyMediaReadModel[];
};

type PropertyRow = Omit<PropertyReadModel, "location" | "media">;

type PropertyLocationReadModel = {
  id: number;
  property_id: number;
  address_line_1: string;
  city: string;
  state_province: string;
  postal_code: string;
  country: string;
  latitude: number | null;
  longitude: number | null;
};

type PropertyMediaReadModel = {
  id: number;
  property_id: number;
  file_url: string;
  type: PropertyMediaType;
  display_order: number;
};

class PropertyNotFoundError extends Error {
  constructor() {
    super("Property not found");
    this.name = "PropertyNotFoundError";
  }
}

export async function findReadableProperties(market: PropertyMarketOption = "All") {
  try {
    const pool = getPgPool();
    const marketTerms = market === "All" ? [] : propertyMarketAliases[market];

    if (marketTerms.length > 0) {
      const properties = await pool.query<PropertyRow>(
        `
          select property.*
          from property
          left join property_location on property_location.property_id = property.id
          where exists (
            select 1
            from unnest($1::text[]) as market_term(term)
            where lower(coalesce(property_location.country, '')) like '%' || lower(market_term.term) || '%'
               or lower(coalesce(property_location.city, '')) like '%' || lower(market_term.term) || '%'
               or lower(coalesce(property_location.state_province, '')) like '%' || lower(market_term.term) || '%'
               or lower(coalesce(property_location.address_line_1, '')) like '%' || lower(market_term.term) || '%'
          )
          order by property.created_at desc
        `,
        [marketTerms],
      );

      if (properties.rows.length > 0) {
        return await hydratePropertyRows(properties.rows);
      }
    } else {
      const properties = await pool.query<PropertyRow>(
        "select * from property order by created_at desc",
      );

      if (properties.rows.length > 0) {
        return await hydratePropertyRows(properties.rows);
      }
    }
  } catch (error) {
    console.warn("Database unavailable for property read; returning no listings.", error);
  }

  return [];
}

export async function findReadablePropertyById(id: number) {
  try {
    const pool = getPgPool();
    const property = await pool.query<PropertyRow>(
      "select * from property where id = $1",
      [id],
    );

    if (property.rows[0]) {
      const [hydrated] = await hydratePropertyRows(property.rows);
      if (hydrated) return hydrated;
    }
  } catch (error) {
    console.warn("Database unavailable for property read by ID.", error);
  }

  throw new PropertyNotFoundError();
}

export function serializeReadableProperty(property: PropertyReadModel) {
  return {
    id: property.id,
    title: property.title,
    price: property.price,
    currency: property.currency ?? "GBP",
    status: property.status,
    property_type: property.property_type,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    area: property.area,
    full_description: property.full_description,
    amenities: property.amenities ?? [],
    created_at: property.created_at,
    location: property.location,
    media: property.media,
  };
}

async function hydratePropertyRows(rows: PropertyRow[]): Promise<PropertyReadModel[]> {
  if (rows.length === 0) return [];

  const pool = getPgPool();
  const ids = rows.map((property) => property.id);
  const locations = await pool.query<PropertyLocationReadModel>(
    "select * from property_location where property_id = any($1::int[])",
    [ids],
  );
  const media = await pool.query<PropertyMediaReadModel>(
    "select * from property_media where property_id = any($1::int[]) order by display_order asc",
    [ids],
  );

  return rows.map((property) => ({
    ...property,
    location: locations.rows.find((location) => location.property_id === property.id) ?? null,
    media: media.rows.filter((item) => item.property_id === property.id),
  }));
}
