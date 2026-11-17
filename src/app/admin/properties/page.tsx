"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  Building2,
  ExternalLink,
  FileText,
  Home,
  ImageIcon,
  Key,
  Landmark,
  MapPin,
  Percent,
  Plus,
  RefreshCcw,
  Search,
  Trash2,
} from "lucide-react";
import { propertyService, type PropertyResponse } from "@/lib/property-service";
import { PropertyMediaType, PropertyStatus } from "@/schema/property.enums";

const propertyCurrencies = ["GBP", "EUR", "USD"] as const;

const lettingServiceOptions = [
  "None (Standard Sale)",
  "Full Letting & Management",
  "Tenant Sourcing Only",
  "Rent Collection & Advisory",
] as const;

const tenancyTypeOptions = [
  "Standard Long Let (12+ Months)",
  "Short Let / Corporate Tenancy",
  "Flexible / Multi-Tenant",
] as const;

const mortgageOptionValues = [
  "Not Applicable / Cash Only",
  "Mortgage Eligible (Up to 75% LTV)",
  "Buy-to-Let Mortgage Available",
  "Commercial / Mixed-Use Mortgage",
  "Bridging & Fast Acquisition Available",
  "Super-Prime Bespoke Facility",
] as const;

const blankForm = {
  title: "",
  price: "",
  currency: "GBP" as (typeof propertyCurrencies)[number],
  status: PropertyStatus.AVAILABLE_FOR_SALE,
  property_type: "Residential",
  letting_service: "None (Standard Sale)",
  tenancy_type: "Standard Long Let (12+ Months)",
  mortgage_option: "Mortgage Eligible (Up to 75% LTV)",
  indicative_ltv: "Up to 75% LTV",
  indicative_rate: "from 0.55% pm",
  bedrooms: "0",
  bathrooms: "0",
  area: "0",
  full_description: "",
  amenities: "",
  address_line_1: "",
  city: "",
  state_province: "",
  postal_code: "",
  country: "",
  image_urls: "",
};

type PropertyForm = typeof blankForm;
type FilterTab = "all" | "buying" | "letting" | "mortgages";

export default function AdminPropertiesPage() {
  const [properties, setProperties] = useState<PropertyResponse[]>([]);
  const [form, setForm] = useState<PropertyForm>(blankForm);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [message, setMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const propertyImageUrls = form.image_urls
    .split("\n")
    .map((url) => url.trim())
    .filter(Boolean)
    .slice(0, 6);

  async function loadProperties() {
    setProperties(await propertyService.getProperties());
  }

  useEffect(() => {
    loadProperties().catch(() => setMessage("Unable to load properties."));
  }, []);

  function updateField(name: keyof PropertyForm, value: string) {
    setForm((current) => ({ ...current, [name]: value }));
  }

  function editProperty(property: PropertyResponse) {
    setEditingId(property.id);

    // Extract structured letting and mortgage tags from amenities if present
    let lettingService = "None (Standard Sale)";
    let tenancyType = "Standard Long Let (12+ Months)";
    let mortgageOption = "Mortgage Eligible (Up to 75% LTV)";
    let indicativeLtv = "Up to 75% LTV";
    let indicativeRate = "from 0.55% pm";

    const standardAmenities: string[] = [];

    (property.amenities || []).forEach((amenity) => {
      if (amenity.startsWith("Letting: ")) {
        lettingService = amenity.replace("Letting: ", "").trim();
      } else if (amenity.startsWith("Tenancy: ")) {
        tenancyType = amenity.replace("Tenancy: ", "").trim();
      } else if (amenity.startsWith("Mortgage: ")) {
        mortgageOption = amenity.replace("Mortgage: ", "").trim();
      } else if (amenity.startsWith("LTV: ")) {
        indicativeLtv = amenity.replace("LTV: ", "").trim();
      } else if (amenity.startsWith("Rate: ")) {
        indicativeRate = amenity.replace("Rate: ", "").trim();
      } else {
        standardAmenities.push(amenity);
      }
    });

    if (property.status === PropertyStatus.AVAILABLE_FOR_RENT && lettingService === "None (Standard Sale)") {
      lettingService = "Full Letting & Management";
    }

    setForm({
      title: property.title,
      price: property.price,
      currency: property.currency ?? "GBP",
      status: property.status,
      property_type: property.property_type,
      letting_service: lettingService,
      tenancy_type: tenancyType,
      mortgage_option: mortgageOption,
      indicative_ltv: indicativeLtv,
      indicative_rate: indicativeRate,
      bedrooms: String(property.bedrooms),
      bathrooms: String(property.bathrooms),
      area: String(property.area),
      full_description: property.full_description,
      amenities: standardAmenities.join("\n"),
      address_line_1: property.location?.address_line_1 ?? "",
      city: property.location?.city ?? "",
      state_province: property.location?.state_province ?? "",
      postal_code: property.location?.postal_code ?? "",
      country: property.location?.country ?? "",
      image_urls: property.media
        .filter((media) => media.type === PropertyMediaType.IMAGE)
        .map((media) => media.file_url)
        .join("\n"),
    });

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function submitProperty(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const media = [
      ...form.image_urls
        .split("\n")
        .map((url, index) => ({
          file_url: url.trim(),
          type: PropertyMediaType.IMAGE,
          display_order: index,
        })),
    ].filter((media) => media.file_url);

    // Combine standard amenities with structured letting & mortgage options
    const parsedAmenities = form.amenities
      .split("\n")
      .map((item) => item.trim())
      .filter(Boolean);

    if (form.letting_service && form.letting_service !== "None (Standard Sale)") {
      parsedAmenities.push(`Letting: ${form.letting_service}`);
      if (form.tenancy_type) {
        parsedAmenities.push(`Tenancy: ${form.tenancy_type}`);
      }
    }

    if (form.mortgage_option && form.mortgage_option !== "Not Applicable / Cash Only") {
      parsedAmenities.push(`Mortgage: ${form.mortgage_option}`);
      if (form.indicative_ltv) {
        parsedAmenities.push(`LTV: ${form.indicative_ltv}`);
      }
      if (form.indicative_rate) {
        parsedAmenities.push(`Rate: ${form.indicative_rate}`);
      }
    }

    const payload = {
      title: form.title,
      price: form.price,
      currency: form.currency,
      status: form.status,
      property_type: form.property_type,
      bedrooms: Number(form.bedrooms),
      bathrooms: Number(form.bathrooms),
      area: Number(form.area),
      full_description: form.full_description,
      amenities: parsedAmenities,
      location: {
        address_line_1: form.address_line_1,
        city: form.city,
        state_province: form.state_province,
        postal_code: form.postal_code,
        country: form.country,
        latitude: null,
        longitude: null,
      },
      media,
    };

    const response = await fetch(
      editingId ? `/api/admin/properties/${editingId}` : "/api/admin/properties",
      {
        method: editingId ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      },
    );

    if (!response.ok) {
      const body = (await response.json().catch(() => null)) as { error?: string } | null;
      setMessage(body?.error ?? "Unable to save property.");
      return;
    }

    setForm(blankForm);
    setEditingId(null);
    setMessage(editingId ? "Property updated successfully." : "Property added successfully.");
    await loadProperties();
  }

  async function removeProperty(id: number) {
    if (!confirm("Are you sure you want to delete this property listing?")) return;
    await fetch(`/api/admin/properties/${id}`, { method: "DELETE" });
    await loadProperties();
  }

  async function uploadImage(file: File) {
    setUploadingImage(true);
    setMessage("");

    const uploadForm = new FormData();
    uploadForm.append("file", file);

    try {
      const response = await fetch("/api/admin/upload-image", {
        method: "POST",
        body: uploadForm,
      });
      const body = (await response.json().catch(() => null)) as { url?: string; error?: string } | null;

      if (!response.ok || !body?.url) {
        setMessage(body?.error ?? "Unable to upload image.");
        return;
      }

      setForm((current) => ({
        ...current,
        image_urls: [current.image_urls.trim(), body.url].filter(Boolean).join("\n"),
      }));
      setMessage("Image uploaded successfully.");
    } finally {
      setUploadingImage(false);
    }
  }

  // Helper flags for properties
  function isLettingProperty(p: PropertyResponse) {
    return (
      p.status === PropertyStatus.AVAILABLE_FOR_RENT ||
      p.status === PropertyStatus.RENTED ||
      p.amenities?.some((a) => a.toLowerCase().includes("letting") || a.toLowerCase().includes("tenancy"))
    );
  }

  function isMortgageProperty(p: PropertyResponse) {
    return (
      p.amenities?.some((a) => a.toLowerCase().includes("mortgage") || a.toLowerCase().includes("ltv")) ||
      p.status === PropertyStatus.AVAILABLE_FOR_SALE ||
      p.status === PropertyStatus.AVAILABLE
    );
  }

  const filteredProperties = useMemo(() => {
    return properties.filter((p) => {
      // Tab filter
      if (activeTab === "buying" && p.status !== PropertyStatus.AVAILABLE_FOR_SALE && p.status !== PropertyStatus.AVAILABLE) {
        return false;
      }
      if (activeTab === "letting" && !isLettingProperty(p)) {
        return false;
      }
      if (activeTab === "mortgages" && !isMortgageProperty(p)) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const titleMatch = p.title.toLowerCase().includes(query);
        const cityMatch = p.location?.city?.toLowerCase().includes(query) ?? false;
        const postMatch = p.location?.postal_code?.toLowerCase().includes(query) ?? false;
        const typeMatch = p.property_type.toLowerCase().includes(query);
        return titleMatch || cityMatch || postMatch || typeMatch;
      }

      return true;
    });
  }, [properties, activeTab, searchQuery]);

  const buyingCount = properties.filter((p) => p.status === PropertyStatus.AVAILABLE_FOR_SALE || p.status === PropertyStatus.AVAILABLE).length;
  const lettingCount = properties.filter(isLettingProperty).length;
  const mortgageCount = properties.filter(isMortgageProperty).length;

  return (
    <div className="space-y-8 select-none">
      {/* Page Title & Status */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-theme-border pb-6">
        <div>
          <p className="eyebrow">Admin Console</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-theme-primary">Property Management</h1>
          <p className="mt-1 text-sm text-theme-muted">
            Manage prime properties across Buying, Selling, Letting, Renting, and Mortgages desks.
          </p>
        </div>
      </div>

      {/* Live Journey Test Desk Navigation Bar */}
      <div className="rounded-2xl border border-theme-border bg-theme-surface p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span className="font-mono text-xs font-bold uppercase tracking-wider text-theme-primary">
              Live Property Desks:
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/property/buying"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-page px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-legacy-red hover:text-legacy-red transition"
            >
              <span>Buying</span>
              <ExternalLink size={11} className="text-theme-muted" />
            </Link>
            <Link
              href="/property/selling"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-page px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-legacy-red hover:text-legacy-red transition"
            >
              <span>Selling</span>
              <ExternalLink size={11} className="text-theme-muted" />
            </Link>
            <Link
              href="/property/letting"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-page px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-legacy-red hover:text-legacy-red transition"
            >
              <Key size={12} className="text-amber-500" />
              <span>Letting</span>
              <ExternalLink size={11} className="text-theme-muted" />
            </Link>
            <Link
              href="/property/renting"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-page px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-legacy-red hover:text-legacy-red transition"
            >
              <span>Renting</span>
              <ExternalLink size={11} className="text-theme-muted" />
            </Link>
            <Link
              href="/property/mortgages"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-theme-border bg-theme-page px-3 py-1.5 text-xs font-medium text-theme-primary hover:border-legacy-red hover:text-legacy-red transition"
            >
              <Percent size={12} className="text-emerald-500" />
              <span>Mortgages</span>
              <ExternalLink size={11} className="text-theme-muted" />
            </Link>
            <Link
              href="/property"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg border border-legacy-red/40 bg-legacy-red/10 px-3 py-1.5 text-xs font-bold text-legacy-red hover:bg-legacy-red hover:text-white transition"
            >
              <span>All Properties</span>
              <ExternalLink size={11} />
            </Link>
          </div>
        </div>
      </div>

      {/* Property Creation / Edit Form */}
      <form onSubmit={submitProperty} className="space-y-6 rounded-2xl border border-theme-border bg-theme-surface p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-theme-border pb-4">
          <div>
            <h2 className="text-xl font-bold text-theme-primary">
              {editingId ? "Edit Property Listing" : "Create New Property Listing"}
            </h2>
            <p className="text-xs text-theme-muted mt-0.5">
              {editingId ? `Updating record #${editingId}` : "Add property data, configure letting options, and set mortgage parameters."}
            </p>
          </div>
          {editingId && (
            <button
              type="button"
              onClick={() => {
                setEditingId(null);
                setForm(blankForm);
              }}
              className="rounded-xl border border-theme-border px-3 py-1.5 text-xs font-semibold text-theme-muted hover:text-theme-primary transition"
            >
              Cancel Edit
            </button>
          )}
        </div>

        {/* 1. Listing Basics */}
        <FormSection
          title="Listing Basics"
          description="Core identity, headline price, and target public section."
          icon={<Building2 size={18} />}
        >
          <AdminInput
            label="Property title"
            help="Clear public title (e.g. Mayfair Two-Bedroom Penthouse & Terrace)."
            value={form.title}
            onChange={(value) => updateField("title", value)}
            placeholder="Mayfair Two-Bedroom Penthouse"
            required
          />
          <AdminInput
            label="Price"
            help="Numeric listing price (e.g. 2850000 for sale or 14500 for monthly rental)."
            value={form.price}
            onChange={(value) => updateField("price", value)}
            placeholder="2850000"
            type="number"
            required
          />
          <Select
            label="Currency"
            help="Currency used for this property listing."
            value={form.currency}
            onChange={(value) => updateField("currency", value)}
            options={[...propertyCurrencies]}
          />
          <Select
            label="Listing status"
            help="Available for Sale powers Property > Buying; Available for Rent powers Property > Renting & Letting. Available, Sold and Rented appear in All Properties. Draft is hidden."
            value={form.status}
            onChange={(value) => updateField("status", value)}
            options={Object.values(PropertyStatus)}
          />
          <AdminInput
            label="Property type"
            help="Category tag (e.g. Super-Prime Residential, Penthouse, Commercial Freehold, Mixed-Use)."
            value={form.property_type}
            onChange={(value) => updateField("property_type", value)}
            placeholder="Super-Prime Residential"
          />
          <AdminInput
            label="Bedrooms"
            help="Total bedrooms (use 0 for commercial freehold)."
            value={form.bedrooms}
            onChange={(value) => updateField("bedrooms", value)}
            placeholder="3"
            type="number"
          />
          <AdminInput
            label="Bathrooms"
            help="Total bathrooms."
            value={form.bathrooms}
            onChange={(value) => updateField("bathrooms", value)}
            placeholder="3"
            type="number"
          />
          <AdminInput
            label="Area (sq ft)"
            help="Total internal floor area in square feet."
            value={form.area}
            onChange={(value) => updateField("area", value)}
            placeholder="2450"
            type="number"
          />
        </FormSection>

        {/* 2. Letting & Tenancy Options (Requested by User) */}
        <FormSection
          title="Letting & Tenancy Options"
          description="Configure letting management services, tenancy duration, and landlord options."
          icon={<Key size={18} />}
        >
          <Select
            label="Letting service option"
            help="Choose the letting package associated with this listing."
            value={form.letting_service}
            onChange={(value) => updateField("letting_service", value)}
            options={[...lettingServiceOptions]}
          />
          <Select
            label="Tenancy duration type"
            help="Specify tenancy terms available for prospective tenants."
            value={form.tenancy_type}
            onChange={(value) => updateField("tenancy_type", value)}
            options={[...tenancyTypeOptions]}
          />
        </FormSection>

        {/* 3. Mortgages & Financing Options (Requested by User) */}
        <FormSection
          title="Mortgages & Financing Options"
          description="Configure mortgage eligibility, indicative loan-to-value, and debt structuring options."
          icon={<Percent size={18} />}
        >
          <Select
            label="Mortgage option"
            help="Indicate mortgage eligibility or financing structure for this property."
            value={form.mortgage_option}
            onChange={(value) => updateField("mortgage_option", value)}
            options={[...mortgageOptionValues]}
          />
          <AdminInput
            label="Indicative LTV"
            help="Loan-to-Value parameter (e.g. Up to 75% LTV)."
            value={form.indicative_ltv}
            onChange={(value) => updateField("indicative_ltv", value)}
            placeholder="Up to 75% LTV"
          />
          <AdminInput
            label="Indicative mortgage rate"
            help="Target borrowing rate (e.g. from 0.55% pm or 3.85% fixed)."
            value={form.indicative_rate}
            onChange={(value) => updateField("indicative_rate", value)}
            placeholder="from 0.55% pm"
          />
        </FormSection>

        {/* 4. Description & Amenities */}
        <FormSection
          title="Description & Amenities"
          description="Detailed editorial property overview and bullet points shown on the detail page."
          icon={<FileText size={18} />}
        >
          <AdminTextarea
            label="Full editorial description"
            help="Comprehensive property narrative, architecture, and prime location context."
            value={form.full_description}
            onChange={(value) => updateField("full_description", value)}
            placeholder="Exemplifying Mayfair classical architecture, this prime residence features..."
            required
          />
          <AdminTextarea
            label="Amenities (one per line)"
            help="Each line becomes an individual feature tag or bullet point on the property view."
            value={form.amenities}
            onChange={(value) => updateField("amenities", value)}
            placeholder={"24/7 Concierge Service\nPrivate Lift Access\nWalled Courtyard Garden\nSecure Underground Parking"}
          />
        </FormSection>

        {/* 5. Location */}
        <FormSection
          title="Location & Address"
          description="Street address, city, and postal code for geographical filtering."
          icon={<MapPin size={18} />}
        >
          <AdminInput
            label="Street address"
            help="Primary street address."
            value={form.address_line_1}
            onChange={(value) => updateField("address_line_1", value)}
            placeholder="14 Berkeley Square"
            required
          />
          <AdminInput
            label="City"
            help="City (e.g. London)."
            value={form.city}
            onChange={(value) => updateField("city", value)}
            placeholder="London"
            required
          />
          <AdminInput
            label="State or province"
            help="County or administrative area."
            value={form.state_province}
            onChange={(value) => updateField("state_province", value)}
            placeholder="Greater London"
            required
          />
          <AdminInput
            label="Postal code"
            help="Postal code (e.g. W1J 6BD)."
            value={form.postal_code}
            onChange={(value) => updateField("postal_code", value)}
            placeholder="W1J 6BD"
            required
          />
          <AdminInput
            label="Country"
            help="Country of property location."
            value={form.country}
            onChange={(value) => updateField("country", value)}
            placeholder="United Kingdom"
            required
          />
        </FormSection>

        {/* 6. Media Gallery */}
        <FormSection
          title="Photography & Media"
          description="Upload images to Cloudinary or paste direct image URLs."
          icon={<ImageIcon size={18} />}
        >
          <FieldFrame label="Upload image" help="Upload directly to cloud storage.">
            <input
              type="file"
              accept="image/*"
              disabled={uploadingImage}
              onChange={(event) => {
                const file = event.target.files?.[0];
                if (file) uploadImage(file);
                event.target.value = "";
              }}
              className="rounded-xl border border-theme-border bg-theme-surface px-4 py-3 text-sm text-theme-primary file:mr-4 file:rounded-lg file:border-0 file:bg-legacy-red file:px-3 file:py-2 file:text-xs file:font-bold file:uppercase file:text-white disabled:cursor-not-allowed disabled:opacity-60"
            />
            {uploadingImage && <span className="text-xs text-theme-muted">Uploading image...</span>}
          </FieldFrame>

          <AdminTextarea
            label="Image URLs (one per line)"
            help="First image is used as the prime featured hero photography."
            value={form.image_urls}
            onChange={(value) => updateField("image_urls", value)}
            placeholder={"https://images.unsplash.com/photo-1600585154340-be6161a56a0c\nhttps://images.unsplash.com/photo-1600607687939-ce8a6c25118c"}
          />

          {propertyImageUrls.length > 0 && (
            <div className="lg:col-span-2">
              <p className="mb-3 text-xs font-bold uppercase tracking-wider text-theme-muted">
                Image Previews ({propertyImageUrls.length})
              </p>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {propertyImageUrls.map((imageUrl, index) => (
                  <div key={`${imageUrl}-${index}`} className="relative aspect-[16/10] overflow-hidden rounded-xl border border-theme-border bg-black">
                    <img src={imageUrl} alt={`Preview ${index + 1}`} className="h-full w-full object-cover" />
                  </div>
                ))}
              </div>
            </div>
          )}
        </FormSection>

        {/* Submit Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-theme-border pt-4">
          <div>{message && <p className="text-sm font-semibold text-legacy-red">{message}</p>}</div>
          <div className="flex items-center gap-3">
            {editingId && (
              <button
                type="button"
                onClick={() => {
                  setEditingId(null);
                  setForm(blankForm);
                }}
                className="rounded-xl border border-theme-border px-5 py-3 text-xs font-bold uppercase tracking-wider text-theme-muted hover:text-theme-primary"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-legacy-red hover:bg-legacy-deepRed px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition"
            >
              <Plus size={15} />
              {editingId ? "Update Property" : "Save & Publish Listing"}
            </button>
          </div>
        </div>
      </form>

      {/* Property Listings Management Desk */}
      <section className="space-y-4">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-b border-theme-border pb-4">
          <div>
            <h2 className="text-2xl font-bold text-theme-primary">Current Property Listings</h2>
            <p className="text-xs text-theme-muted mt-0.5">
              Filter and manage listings across all service journeys.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-theme-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by title or location..."
              className="w-full rounded-xl border border-theme-border bg-theme-surface pl-9 pr-4 py-2 text-xs text-theme-primary placeholder:text-theme-muted focus:outline-none focus:border-legacy-red"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("all")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "all"
                ? "bg-legacy-red text-white"
                : "border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-primary"
            }`}
          >
            All Listings ({properties.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("buying")}
            className={`rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "buying"
                ? "bg-legacy-red text-white"
                : "border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-primary"
            }`}
          >
            Buying / Sales ({buyingCount})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("letting")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "letting"
                ? "bg-amber-600 text-white"
                : "border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-primary"
            }`}
          >
            <Key size={13} />
            <span>Letting & Renting ({lettingCount})</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("mortgages")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-bold transition ${
              activeTab === "mortgages"
                ? "bg-emerald-600 text-white"
                : "border border-theme-border bg-theme-surface text-theme-muted hover:text-theme-primary"
            }`}
          >
            <Percent size={13} />
            <span>Mortgage Eligible ({mortgageCount})</span>
          </button>
        </div>

        {/* Listings List */}
        <div className="grid gap-3">
          {filteredProperties.length === 0 ? (
            <div className="rounded-2xl border border-theme-border bg-theme-surface p-12 text-center text-theme-muted">
              <Building2 size={36} className="mx-auto mb-3 opacity-40" />
              <p className="font-semibold text-theme-primary">No properties match this filter.</p>
              <p className="text-xs mt-1">Try switching tabs or adjusting your search keyword.</p>
            </div>
          ) : (
            filteredProperties.map((property) => {
              const hasLetting = isLettingProperty(property);
              const hasMortgage = isMortgageProperty(property);

              return (
                <article
                  key={property.id}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-theme-border bg-theme-surface p-4 hover:border-theme-primary/30 transition shadow-sm"
                >
                  <div className="flex items-start gap-4">
                    {/* Thumbnail */}
                    {property.media?.[0]?.file_url ? (
                      <div className="h-16 w-20 shrink-0 overflow-hidden rounded-xl border border-theme-border bg-black">
                        <img
                          src={property.media[0].file_url}
                          alt={property.title}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ) : (
                      <div className="grid h-16 w-20 shrink-0 place-items-center rounded-xl border border-theme-border bg-theme-page text-theme-muted">
                        <Building2 size={20} />
                      </div>
                    )}

                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-bold text-theme-primary text-sm sm:text-base">{property.title}</h3>
                        {/* Status Chip */}
                        <span className="rounded-full border border-theme-border bg-theme-page px-2 py-0.5 text-[10px] font-bold text-theme-muted uppercase">
                          {property.status}
                        </span>
                        {/* Letting Badge */}
                        {hasLetting && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 text-[10px] font-bold text-amber-500 uppercase">
                            <Key size={10} />
                            Letting
                          </span>
                        )}
                        {/* Mortgage Badge */}
                        {hasMortgage && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-bold text-emerald-500 uppercase">
                            <Percent size={10} />
                            Mortgages
                          </span>
                        )}
                      </div>

                      <p className="text-xs text-theme-muted">
                        {property.property_type} · {property.currency} {Number(property.price).toLocaleString()} · {property.bedrooms} Bed · {property.bathrooms} Bath · {property.area} sq ft
                      </p>

                      <p className="text-[11px] text-theme-muted flex items-center gap-1">
                        <MapPin size={11} className="text-legacy-red" />
                        <span>
                          {[property.location?.address_line_1, property.location?.city, property.location?.postal_code]
                            .filter(Boolean)
                            .join(", ") || "Mayfair, London"}
                        </span>
                      </p>
                    </div>
                  </div>

                  {/* Actions & Public Desk Links */}
                  <div className="flex flex-wrap items-center gap-2 sm:self-center">
                    {/* View on Public Desks */}
                    <Link
                      href={hasLetting ? "/property/renting" : "/property/buying"}
                      target="_blank"
                      title="View public listing on desk"
                      className="inline-flex items-center gap-1 rounded-xl border border-theme-border bg-theme-page px-2.5 py-2 text-[11px] font-semibold text-theme-muted hover:border-legacy-red hover:text-legacy-red transition"
                    >
                      <span>Public</span>
                      <ExternalLink size={11} />
                    </Link>

                    {/* Edit Button */}
                    <button
                      type="button"
                      onClick={() => editProperty(property)}
                      title="Edit this listing"
                      className="inline-flex items-center gap-1 rounded-xl border border-theme-border bg-theme-page px-3 py-2 text-xs font-bold uppercase text-theme-primary hover:border-theme-primary transition"
                    >
                      <RefreshCcw size={13} />
                      <span>Edit</span>
                    </button>

                    {/* Delete Button */}
                    <button
                      type="button"
                      onClick={() => removeProperty(property.id)}
                      title="Delete this listing"
                      className="inline-flex items-center gap-1 rounded-xl border border-red-500/30 bg-red-500/10 px-3 py-2 text-xs font-bold uppercase text-red-500 hover:bg-red-500 hover:text-white transition"
                    >
                      <Trash2 size={13} />
                      <span>Delete</span>
                    </button>
                  </div>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}

function FormSection({
  children,
  description,
  icon = <FileText size={18} />,
  title,
}: {
  children: React.ReactNode;
  description: string;
  icon?: React.ReactNode;
  title: string;
}) {
  return (
    <section className="rounded-2xl border border-theme-border bg-theme-page p-5">
      <div className="mb-5 flex items-start gap-3">
        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-theme-border bg-theme-surface text-legacy-red">
          {icon}
        </span>
        <div>
          <h2 className="text-lg font-bold text-theme-primary">{title}</h2>
          <p className="mt-1 text-sm leading-6 text-theme-muted">{description}</p>
        </div>
      </div>
      <div className="grid gap-4 lg:grid-cols-2">{children}</div>
    </section>
  );
}

function FieldFrame({
  children,
  help,
  label,
}: {
  children: React.ReactNode;
  help: string;
  label: string;
}) {
  return (
    <label className="grid gap-2 text-sm text-theme-secondary">
      <span className="font-semibold text-theme-primary">{label}</span>
      {children}
      <span className="text-xs leading-5 text-theme-muted">{help}</span>
    </label>
  );
}

function AdminInput({
  help,
  label,
  onChange,
  ...props
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> & {
  help: string;
  label: string;
  onChange: (value: string) => void;
}) {
  return (
    <FieldFrame label={label} help={help}>
      <input
        {...props}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-theme-border bg-theme-surface px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted focus:outline-none focus:border-legacy-red"
      />
    </FieldFrame>
  );
}

function AdminTextarea({
  help,
  label,
  onChange,
  ...props
}: Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, "onChange"> & {
  help: string;
  label: string;
  onChange: (value: string) => void;
}) {
  return (
    <FieldFrame label={label} help={help}>
      <textarea
        {...props}
        rows={4}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-theme-border bg-theme-surface px-4 py-3 text-sm text-theme-primary placeholder:text-theme-muted focus:outline-none focus:border-legacy-red"
      />
    </FieldFrame>
  );
}

function Select({
  help,
  label,
  onChange,
  options,
  value,
}: {
  help: string;
  label: string;
  onChange: (value: string) => void;
  options: readonly string[] | string[];
  value: string;
}) {
  return (
    <FieldFrame label={label} help={help}>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="rounded-xl border border-theme-border bg-theme-surface px-4 py-3 text-sm text-theme-primary focus:outline-none focus:border-legacy-red"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </FieldFrame>
  );
}
