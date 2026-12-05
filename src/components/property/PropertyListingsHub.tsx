"use client";

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Bath,
  Bed,
  Building2,
  ChevronLeft,
  ChevronRight,
  Filter,
  LayoutGrid,
  List,
  MapPin,
  Maximize2,
  Search,
  X,
} from "lucide-react";
import { propertyMarketOptions, type PropertyMarketOption } from "@/lib/property-markets";
import { propertyService } from "@/lib/property-service";
import {
  filterPropertyViewModels,
  mapPropertyToViewModel,
  type PropertyViewModel,
} from "@/lib/property-view-model";
import { canOptimizeImage, cn } from "@/lib/utils";
import { PropertyStatus } from "@/schema/property.enums";

const fallbackImage =
  "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80";

type SortMode = "created-desc" | "price-desc" | "price-asc" | "area-desc";

export function isMortgageProperty(property: PropertyViewModel) {
  return (
    property.status === PropertyStatus.MORTGAGES ||
    property.status === ("Mortgages" as PropertyStatus) ||
    (property.amenities &&
      property.amenities.some(
        (a) =>
          a.toLowerCase().includes("mortgage") ||
          a.toLowerCase().includes("ltv") ||
          a.toLowerCase().includes("rate:") ||
          a.toLowerCase().includes("finance")
      ))
  );
}

export function isBuyingProperty(property: PropertyViewModel) {
  return (
    property.status === PropertyStatus.AVAILABLE_FOR_SALE ||
    property.status === PropertyStatus.AVAILABLE
  );
}

export function isRentingProperty(property: PropertyViewModel) {
  return (
    property.status === PropertyStatus.AVAILABLE_FOR_RENT ||
    property.status === PropertyStatus.RENTED
  );
}

type PropertyListingsHubProps = {
  /** Limits the list to one journey, e.g. properties for sale; every public listing when omitted */
  statuses?: PropertyStatus[];
  /** Journey category filter: mortgages, buying, renting, or all */
  categoryFilter?: "all" | "buying" | "renting" | "mortgages";
  /** No heading or description, for pages whose own title already introduces the list */
  hideIntro?: boolean;
  heading?: string;
  description?: string;
  emptyTitle?: string;
  emptyText?: string;
};

export function PropertyListingsHub({
  statuses,
  categoryFilter,
  hideIntro = false,
  heading = "Available Properties",
  description = "Browse live property records, compare prime specifications, and submit direct acquisitions or lettings enquiries.",
  emptyTitle = "New listings coming soon",
  emptyText = "Please contact our Mayfair desk for off-market opportunities.",
}: PropertyListingsHubProps = {}) {
  const listingsContainerRef = useRef<HTMLDivElement | null>(null);
  const [properties, setProperties] = useState<PropertyViewModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedMarket, setSelectedMarket] = useState<PropertyMarketOption>("All");
  const [selectedCategory, setSelectedCategory] = useState<"all" | "buying" | "renting" | "mortgages">(
    categoryFilter ?? "all"
  );
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<SortMode>("created-desc");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(6);

  useEffect(() => {
    let active = true;

    setLoading(true);
    propertyService
      .getProperties()
      .then((items) => {
        if (!active) return;
        const mapped = items.map(mapPropertyToViewModel);
        let relevant = statuses ? mapped.filter((item) => statuses.includes(item.status)) : mapped;
        if (categoryFilter === "mortgages") {
          relevant = relevant.filter(isMortgageProperty);
        } else if (categoryFilter === "buying") {
          relevant = relevant.filter(isBuyingProperty);
        } else if (categoryFilter === "renting") {
          relevant = relevant.filter(isRentingProperty);
        }
        setProperties(relevant);
        setError(null);
      })
      .catch((loadError: unknown) => {
        if (!active) return;
        setError(loadError instanceof Error ? loadError.message : "Unable to load properties.");
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [statuses, categoryFilter]);

  useEffect(() => {
    setCurrentPage(1);
  }, [selectedMarket, selectedCategory, searchQuery, sortBy, itemsPerPage]);

  const filteredProperties = useMemo(() => {
    let filtered = filterPropertyViewModels(properties, {
      market: selectedMarket,
      statuses,
    });

    if (!categoryFilter) {
      if (selectedCategory === "buying") {
        filtered = filtered.filter(isBuyingProperty);
      } else if (selectedCategory === "mortgages") {
        filtered = filtered.filter(isMortgageProperty);
      } else if (selectedCategory === "renting") {
        filtered = filtered.filter(isRentingProperty);
      }
    }

    if (searchQuery.trim()) {
      const terms = searchQuery.toLowerCase().trim().split(/\s+/);
      filtered = filtered.filter((prop) => {
        const searchableText = [
          prop.title,
          prop.addressLabel,
          prop.city,
          prop.country,
          prop.propertyType,
          prop.description,
          ...(prop.amenities ?? []),
        ]
          .join(" ")
          .toLowerCase();

        return terms.every((term) => searchableText.includes(term));
      });
    }

    return filtered.sort((left, right) => {
      if (sortBy === "price-desc") return right.price - left.price;
      if (sortBy === "price-asc") return left.price - right.price;
      if (sortBy === "area-desc") return right.area - left.area;
      return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime();
    });
  }, [properties, selectedMarket, selectedCategory, searchQuery, sortBy, statuses, categoryFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / itemsPerPage));
  const paginatedProperties = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProperties.slice(startIndex, startIndex + itemsPerPage);
  }, [currentPage, filteredProperties, itemsPerPage]);

  const startRecord = filteredProperties.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1;
  const endRecord = Math.min(currentPage * itemsPerPage, filteredProperties.length);

  function handlePageChange(newPage: number) {
    if (newPage < 1 || newPage > totalPages) return;
    setCurrentPage(newPage);
    const topOffset = listingsContainerRef.current
      ? listingsContainerRef.current.getBoundingClientRect().top + window.scrollY - 120
      : 0;
    window.scrollTo({ top: topOffset, behavior: "smooth" });
  }

  function resetFilters() {
    setSelectedMarket("All");
    setSelectedCategory(categoryFilter ?? "all");
    setSearchQuery("");
    setSortBy("created-desc");
  }

  const hasActiveFilters =
    selectedMarket !== "All" ||
    selectedCategory !== (categoryFilter ?? "all") ||
    searchQuery.trim().length > 0 ||
    sortBy !== "created-desc";

  const buyingCount = properties.filter(isBuyingProperty).length;
  const mortgageCount = properties.filter(isMortgageProperty).length;
  const rentingCount = properties.filter(isRentingProperty).length;

  return (
    <div ref={listingsContainerRef} className="select-none font-sans">
      {/* Header & View Mode Ribbon */}
      <div
        className={cn(
          "flex flex-col justify-between gap-6 border-b border-white/10 [html.light_&]:border-black/10 pb-8 lg:flex-row lg:items-end",
          hideIntro && properties.length === 0 && "hidden"
        )}
      >
        <div className={hideIntro ? "hidden" : undefined}>
          <p className="eyebrow mb-2">Prime Real Estate</p>
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl text-white [html.light_&]:text-[#121316]">
            {heading}
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300 [html.light_&]:text-[#555d6b] leading-relaxed">
            {description}
          </p>
        </div>

        {properties.length > 0 && (
          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center gap-1 rounded-sm border border-white/15 bg-black/40 p-1 backdrop-blur-md [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-[#FAF8F5]">
              <IconButton active={viewMode === "grid"} label="Grid view" onClick={() => setViewMode("grid")}>
                <LayoutGrid size={16} />
              </IconButton>
              <IconButton active={viewMode === "list"} label="List view" onClick={() => setViewMode("list")}>
                <List size={16} />
              </IconButton>
            </div>
            <div className="rounded-sm border border-white/10 bg-white/[0.04] px-4 py-2 font-mono text-xs text-slate-300 [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
              <span className="font-bold text-white [html.light_&]:text-[#121316]">{filteredProperties.length}</span>{" "}
              {filteredProperties.length === 1 ? "Property" : "Properties"}
            </div>
          </div>
        )}
      </div>

      {/* Filter & Search Desk */}
      {properties.length > 0 && (
        <div className="mt-8 space-y-4">
          {/* Top Category Segmented Pills (only if not locked by route journey) */}
          {!statuses && !categoryFilter && (
            <div className="flex flex-wrap items-center gap-2">
              <CategoryPill
                active={selectedCategory === "all"}
                count={properties.length}
                label="All Properties"
                onClick={() => setSelectedCategory("all")}
              />
              <CategoryPill
                active={selectedCategory === "buying"}
                count={buyingCount}
                label="Buying / For Sale"
                onClick={() => setSelectedCategory("buying")}
              />
              <CategoryPill
                active={selectedCategory === "mortgages"}
                count={mortgageCount}
                label="Mortgage-Eligible"
                onClick={() => setSelectedCategory("mortgages")}
              />
              <CategoryPill
                active={selectedCategory === "renting"}
                count={rentingCount}
                label="Rentals"
                onClick={() => setSelectedCategory("renting")}
              />
            </div>
          )}

          {/* Interactive Search & Filter Ribbon */}
          <div className="rounded-md border border-white/10 bg-[#0e0e14]/90 p-4 sm:p-5 backdrop-blur-xl [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-white [html.light_&]:shadow-[0_4px_24px_rgba(0,0,0,0.03)]">
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-12 lg:items-center">
              {/* Search Bar */}
              <div className="relative sm:col-span-2 lg:col-span-5">
                <Search
                  size={16}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 [html.light_&]:text-[#857F77]"
                />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  aria-label="Search by location, keyword, or address"
                  placeholder="Search by location, keyword, or address..."
                  className="w-full rounded-sm border border-white/15 bg-black/40 pl-10 pr-9 py-2.5 text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-legacy-red [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818] [html.light_&]:placeholder-[#857F77]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white [html.light_&]:text-[#857F77] [html.light_&]:hover:text-[#181818]"
                    title="Clear search"
                  >
                    <X size={14} />
                  </button>
                )}
              </div>

              {/* Market Selector */}
              <div className="sm:col-span-1 lg:col-span-3">
                <select
                  value={selectedMarket}
                  aria-label="Filter by property market"
                  onChange={(e) => setSelectedMarket(e.target.value as PropertyMarketOption)}
                  className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-legacy-red [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]"
                >
                  <option value="All">All Prime Markets</option>
                  {propertyMarketOptions
                    .filter((m) => m !== "All")
                    .map((market) => (
                      <option key={market} value={market}>
                        {market}
                      </option>
                    ))}
                </select>
              </div>

              {/* Sort By Selector */}
              <div className="sm:col-span-1 lg:col-span-3">
                <select
                  value={sortBy}
                  aria-label="Sort properties"
                  onChange={(e) => setSortBy(e.target.value as SortMode)}
                  className="w-full rounded-sm border border-white/15 bg-black/40 px-3.5 py-2.5 text-xs sm:text-sm text-white focus:outline-none focus:ring-1 focus:ring-legacy-red [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]"
                >
                  <option value="created-desc">Sort: Newest First</option>
                  <option value="price-desc">Sort: Price High to Low</option>
                  <option value="price-asc">Sort: Price Low to High</option>
                  <option value="area-desc">Sort: Largest Area</option>
                </select>
              </div>

              {/* Reset Button */}
              <div className="sm:col-span-2 lg:col-span-1 flex justify-end">
                <button
                  type="button"
                  onClick={resetFilters}
                  disabled={!hasActiveFilters}
                  className={cn(
                    "w-full lg:w-auto inline-flex items-center justify-center gap-1.5 rounded-sm border px-3.5 py-2.5 text-xs font-bold uppercase tracking-wider transition",
                    hasActiveFilters
                      ? "border-legacy-red/50 bg-legacy-red/10 text-legacy-red hover:bg-legacy-red hover:text-white"
                      : "border-white/10 bg-transparent text-slate-500 opacity-50 cursor-not-allowed [html.light_&]:border-black/10 [html.light_&]:text-[#857F77]"
                  )}
                  title="Reset all filters"
                >
                  <Filter size={13} />
                  <span>Reset</span>
                </button>
              </div>
            </div>

            {/* Active Filters Pill Row */}
            {hasActiveFilters && (
              <div className="mt-3.5 pt-3.5 border-t border-white/10 flex flex-wrap items-center gap-2 [html.light_&]:border-[#E8E5E0]">
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-slate-400 [html.light_&]:text-[#706D68] mr-1">
                  Active Filters:
                </span>
                {selectedMarket !== "All" && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
                    Market: {selectedMarket}
                    <button
                      type="button"
                      onClick={() => setSelectedMarket("All")}
                      className="text-slate-400 hover:text-legacy-red"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                {selectedCategory !== (categoryFilter ?? "all") && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
                    Category: {selectedCategory}
                    <button
                      type="button"
                      onClick={() => setSelectedCategory(categoryFilter ?? "all")}
                      className="text-slate-400 hover:text-legacy-red"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                {searchQuery.trim() && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-2.5 py-1 text-xs text-white [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]">
                    &ldquo;{searchQuery}&rdquo;
                    <button
                      type="button"
                      onClick={() => setSearchQuery("")}
                      className="text-slate-400 hover:text-legacy-red"
                    >
                      <X size={12} />
                    </button>
                  </span>
                )}
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs text-legacy-red hover:underline ml-1 font-semibold"
                >
                  Clear all
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Content Area */}
      {loading ? (
        <LoadingSkeleton />
      ) : error ? (
        <EmptyState title="Unable to load properties" text={error} />
      ) : paginatedProperties.length === 0 ? (
        properties.length === 0 ? (
          <EmptyState title={emptyTitle} text={emptyText} />
        ) : (
          <EmptyState
            title="No matching properties found"
            text="No properties match your current search and filter criteria. You can clear filters or contact our Mayfair desk for off-market acquisitions."
            hasActiveFilters={hasActiveFilters}
            onReset={resetFilters}
          />
        )
      ) : viewMode === "grid" ? (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {paginatedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      ) : (
        <div className="mt-8 grid gap-5">
          {paginatedProperties.map((property) => (
            <PropertyListRow key={property.id} property={property} />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {!loading && !error && filteredProperties.length > 0 && (
        <Pagination
          currentPage={currentPage}
          endRecord={endRecord}
          filteredCount={filteredProperties.length}
          itemsPerPage={itemsPerPage}
          setItemsPerPage={setItemsPerPage}
          startRecord={startRecord}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}

function PropertyCard({ property }: { property: PropertyViewModel }) {
  return (
    <article className="group relative flex flex-col overflow-hidden rounded-md border border-white/10 bg-[#0e0e14] [html.light_&]:bg-white [html.light_&]:border-[#E8E5E0] [html.light_&]:shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.08)] [html.light_&]:hover:border-[#D5CFC5]">
      {/* Featured Media */}
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-black/40">
        <Image
          src={property.featuredImage ?? fallbackImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
          unoptimized={!canOptimizeImage(property.featuredImage ?? fallbackImage)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <StatusBadge status={property.status} />
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {property.propertyType}
          </span>
        </div>

        {/* Bottom Tag if Mortgage Eligible */}
        {isMortgageProperty(property) && property.status !== PropertyStatus.MORTGAGES && (
          <div className="absolute bottom-3 left-3 z-10">
            <span className="inline-flex items-center rounded-md border border-stone-500/40 bg-stone-950/80 backdrop-blur-md px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-stone-300 [html.light_&]:border-stone-600/40 [html.light_&]:bg-stone-50 [html.light_&]:text-stone-900">
              Mortgage Eligible
            </span>
          </div>
        )}
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="font-sans text-2xl font-bold tracking-tight text-white [html.light_&]:text-[#121316]">
              {property.priceDisplay}
            </span>
          </div>

          <h3 className="display mt-2 text-xl sm:text-2xl text-white group-hover:text-legacy-red transition-colors [html.light_&]:text-[#121316] line-clamp-2">
            <Link href={`/property/${property.id}`} className="focus-ring">
              {property.title}
            </Link>
          </h3>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400 [html.light_&]:text-[#6E6A63]">
            <MapPin size={13} className="text-legacy-red shrink-0" />
            <span className="truncate">{property.addressLabel || "Location available on request"}</span>
          </p>
        </div>

        {/* Specifications Strip */}
        <div className="mt-5">
          <div className="grid grid-cols-3 gap-2 border-y border-theme-border py-3 text-center">
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase text-slate-400 [html.light_&]:text-[#857F77]">
                Beds
              </span>
              <span className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-white [html.light_&]:text-[#121316]">
                <Bed size={13} className="text-legacy-red shrink-0" />
                <span>{property.bedrooms}</span>
              </span>
            </div>
            <div className="min-w-0 border-x border-white/10 [html.light_&]:border-[#E8E5E0]">
              <span className="block text-[10px] font-bold uppercase text-slate-400 [html.light_&]:text-[#857F77]">
                Baths
              </span>
              <span className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-white [html.light_&]:text-[#121316]">
                <Bath size={13} className="text-legacy-red shrink-0" />
                <span>{property.bathrooms}</span>
              </span>
            </div>
            <div className="min-w-0">
              <span className="block text-[10px] font-bold uppercase text-slate-400 [html.light_&]:text-[#857F77]">
                Area
              </span>
              <span className="mt-0.5 flex items-center justify-center gap-1 text-xs font-bold text-white [html.light_&]:text-[#121316]">
                <Maximize2 size={12} className="text-legacy-red shrink-0" />
                <span className="truncate">{property.area > 0 ? `${property.area.toLocaleString()} sq ft` : "—"}</span>
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <Link
              href={`/property/${property.id}`}
              className="rounded-sm border border-white/15 bg-white/5 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:border-legacy-red hover:text-legacy-red [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:hover:bg-[#EFECE6] [html.light_&]:text-[#181818]"
            >
              View Details
            </Link>
            <Link
              href={`/property/${property.id}#apply`}
              className="rounded-sm bg-button py-2.5 text-center text-xs font-bold uppercase tracking-wider text-white transition hover:bg-button-hover shadow-sm"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function PropertyListRow({ property }: { property: PropertyViewModel }) {
  return (
    <article className="group relative flex flex-col md:flex-row overflow-hidden rounded-md border border-white/10 bg-[#0e0e14] [html.light_&]:bg-white [html.light_&]:border-[#E8E5E0] [html.light_&]:shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_15px_30px_rgba(0,0,0,0.08)] [html.light_&]:hover:border-[#D5CFC5]">
      {/* Featured Media */}
      <div className="relative md:w-72 lg:w-80 shrink-0 aspect-[16/10] md:aspect-auto overflow-hidden bg-black/40">
        <Image
          src={property.featuredImage ?? fallbackImage}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 320px"
          className="object-cover transition duration-700 group-hover:scale-105"
          unoptimized={!canOptimizeImage(property.featuredImage ?? fallbackImage)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30 pointer-events-none md:hidden" />

        <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5">
          <StatusBadge status={property.status} />
        </div>

        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center rounded-full border border-white/20 bg-black/60 backdrop-blur-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
            {property.propertyType}
          </span>
        </div>
      </div>

      {/* Row Content */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div>
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span className="font-sans text-2xl font-bold tracking-tight text-white [html.light_&]:text-[#121316]">
                {property.priceDisplay}
              </span>
              <h3 className="mt-1 text-base sm:text-lg font-bold text-white group-hover:text-legacy-red transition-colors [html.light_&]:text-[#121316]">
                <Link href={`/property/${property.id}`}>{property.title}</Link>
              </h3>
            </div>
            {isMortgageProperty(property) && property.status !== PropertyStatus.MORTGAGES && (
              <span className="rounded-full border border-stone-600/40 bg-stone-50 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-stone-800 [html.dark_&]:border-stone-500/40 [html.dark_&]:bg-stone-500/10 [html.dark_&]:text-stone-300">
                Mortgage Eligible
              </span>
            )}
          </div>

          <p className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-400 [html.light_&]:text-[#6E6A63]">
            <MapPin size={13} className="text-legacy-red shrink-0" />
            <span>{property.addressLabel || "Location available on request"}</span>
          </p>

          {property.description && (
            <p className="mt-3 line-clamp-2 text-xs leading-relaxed text-slate-400 [html.light_&]:text-[#555d6b]">
              {property.description}
            </p>
          )}
        </div>

        {/* Specifications and Actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-4 [html.light_&]:border-[#E8E5E0]">
          <div className="flex items-center gap-4 text-xs font-mono text-slate-400 [html.light_&]:text-[#706D68]">
            <span className="flex items-center gap-1.5">
              <Bed size={14} className="text-legacy-red" />
              <strong className="text-white [html.light_&]:text-[#121316]">{property.bedrooms}</strong> Beds
            </span>
            <span className="h-3 w-px bg-white/15 [html.light_&]:bg-black/10" />
            <span className="flex items-center gap-1.5">
              <Bath size={14} className="text-legacy-red" />
              <strong className="text-white [html.light_&]:text-[#121316]">{property.bathrooms}</strong> Baths
            </span>
            {property.area > 0 && (
              <>
                <span className="h-3 w-px bg-white/15 [html.light_&]:bg-black/10" />
                <span className="flex items-center gap-1.5">
                  <Maximize2 size={13} className="text-legacy-red" />
                  <strong className="text-white [html.light_&]:text-[#121316]">{property.area.toLocaleString()}</strong> sq ft
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <Link
              href={`/property/${property.id}`}
              className="rounded-sm border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:border-legacy-red hover:text-legacy-red [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:hover:bg-[#EFECE6] [html.light_&]:text-[#181818]"
            >
              View Details
            </Link>
            <Link
              href={`/property/${property.id}#apply`}
              className="rounded-sm bg-button px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-button-hover shadow-sm"
            >
              Enquire
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}

function StatusBadge({ status }: { status: PropertyStatus }) {
  const getBadgeStyle = () => {
    switch (status) {
      case PropertyStatus.AVAILABLE:
      case PropertyStatus.AVAILABLE_FOR_SALE:
        return "border-stone-500/40 bg-stone-500/15 text-stone-300 [html.light_&]:border-stone-600/30 [html.light_&]:bg-stone-50 [html.light_&]:text-stone-800";
      case PropertyStatus.AVAILABLE_FOR_RENT:
        return "border-amber-500/40 bg-amber-500/15 text-amber-300 [html.light_&]:border-amber-600/30 [html.light_&]:bg-amber-50 [html.light_&]:text-amber-800";
      case PropertyStatus.MORTGAGES:
        return "border-sky-500/40 bg-sky-500/15 text-sky-300 [html.light_&]:border-sky-600/30 [html.light_&]:bg-sky-50 [html.light_&]:text-sky-800";
      case PropertyStatus.SOLD:
      case PropertyStatus.RENTED:
        return "border-slate-500/30 bg-slate-500/15 text-slate-300 [html.light_&]:border-slate-400/30 [html.light_&]:bg-slate-100 [html.light_&]:text-slate-700";
      default:
        return "border-slate-500/30 bg-slate-500/15 text-slate-300 [html.light_&]:border-slate-400/30 [html.light_&]:bg-slate-100 [html.light_&]:text-slate-700";
    }
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider backdrop-blur-md",
        getBadgeStyle()
      )}
    >
      {status}
    </span>
  );
}

function CategoryPill({
  active,
  count,
  label,
  onClick,
}: {
  active: boolean;
  count: number;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "inline-flex items-center gap-2 rounded-sm px-3.5 py-2 text-xs font-semibold transition-all",
        active
          ? "bg-button text-white shadow-sm"
          : "border border-white/10 bg-white/[0.04] text-slate-300 hover:text-white hover:border-white/20 [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-white [html.light_&]:text-[#555d6b] [html.light_&]:hover:text-[#181818] [html.light_&]:hover:border-[#D5CFC5]"
      )}
    >
      <span>{label}</span>
      <span
        className={cn(
          "rounded-md px-1.5 py-0.5 text-[10px] font-mono font-bold",
          active
            ? "bg-white/20 text-white"
            : "bg-white/10 text-slate-400 [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#857F77]"
        )}
      >
        {count}
      </span>
    </button>
  );
}

function IconButton({
  active,
  children,
  label,
  onClick,
}: {
  active: boolean;
  children: ReactNode;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "grid h-8 w-8 place-items-center rounded-lg transition-all",
        active
          ? "bg-button text-white shadow-xs"
          : "text-slate-400 hover:text-white [html.light_&]:text-[#857F77] [html.light_&]:hover:text-[#181818]"
      )}
      aria-label={label}
      title={label}
    >
      {children}
    </button>
  );
}

function LoadingSkeleton() {
  return (
    <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {[1, 2, 3, 4, 5, 6].map((i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-md border border-white/10 bg-[#0e0e14] [html.light_&]:bg-white [html.light_&]:border-[#E8E5E0]"
        >
          <div className="aspect-[16/10] w-full bg-white/5 [html.light_&]:bg-black/[0.04]" />
          <div className="p-6 space-y-4">
            <div className="h-6 w-1/3 rounded-md bg-white/10 [html.light_&]:bg-black/[0.06]" />
            <div className="h-5 w-3/4 rounded-md bg-white/10 [html.light_&]:bg-black/[0.06]" />
            <div className="h-4 w-1/2 rounded-md bg-white/5 [html.light_&]:bg-black/[0.04]" />
            <div className="h-10 w-full rounded-sm bg-white/5 [html.light_&]:bg-black/[0.04]" />
            <div className="grid grid-cols-2 gap-2 pt-2">
              <div className="h-9 rounded-sm bg-white/10 [html.light_&]:bg-black/[0.06]" />
              <div className="h-9 rounded-sm bg-white/10 [html.light_&]:bg-black/[0.06]" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function EmptyState({
  title,
  text,
  hasActiveFilters = false,
  onReset,
}: {
  title: string;
  text: string;
  hasActiveFilters?: boolean;
  onReset?: () => void;
}) {
  return (
    <div className="mt-10 rounded-md border border-white/10 bg-[#0e0e14]/70 p-12 text-center backdrop-blur-xl [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-white [html.light_&]:shadow-sm">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-md border border-white/15 bg-white/5 [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5]">
        <Building2 size={26} className="text-legacy-red" />
      </div>
      <h3 className="mt-4 text-xl font-bold text-white [html.light_&]:text-[#121316]">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-400 [html.light_&]:text-[#6E6A63] leading-relaxed">
        {text}
      </p>
      {hasActiveFilters && onReset && (
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-sm bg-button px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:bg-button-hover transition shadow-sm"
          >
            Clear All Filters
          </button>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/5 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white hover:border-legacy-red transition [html.light_&]:border-[#D8D2C8] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#181818]"
          >
            Contact Mayfair Desk
          </Link>
        </div>
      )}
    </div>
  );
}

function Pagination({
  currentPage,
  endRecord,
  filteredCount,
  itemsPerPage,
  setItemsPerPage,
  startRecord,
  totalPages,
  onPageChange,
}: {
  currentPage: number;
  endRecord: number;
  filteredCount: number;
  itemsPerPage: number;
  setItemsPerPage: (value: number) => void;
  startRecord: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}) {
  return (
    <div className="mt-12 flex flex-col items-center justify-between gap-4 rounded-md border border-white/10 bg-[#0e0e14]/90 p-4 backdrop-blur-2xl sm:flex-row [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-white [html.light_&]:shadow-sm">
      <div className="text-xs font-mono text-slate-400 [html.light_&]:text-[#6E6A63]">
        Showing <strong className="text-white [html.light_&]:text-[#121316]">{startRecord}</strong>–
        <strong className="text-white [html.light_&]:text-[#121316]">{endRecord}</strong> of{" "}
        <strong className="text-white [html.light_&]:text-[#121316]">{filteredCount}</strong> prime properties
      </div>
      <div className="flex items-center gap-1.5">
        <IconButton active={false} label="Previous page" onClick={() => onPageChange(currentPage - 1)}>
          <ChevronLeft size={16} />
        </IconButton>
        {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange(page)}
            className={cn(
              "grid h-8 w-8 place-items-center rounded-sm text-xs font-bold transition",
              currentPage === page
                ? "bg-button text-white shadow-xs"
                : "border border-white/10 bg-white/5 text-slate-400 hover:text-white [html.light_&]:border-[#E8E5E0] [html.light_&]:bg-[#FAF8F5] [html.light_&]:text-[#6E6A63] [html.light_&]:hover:text-[#181818]"
            )}
          >
            {page}
          </button>
        ))}
        <IconButton active={false} label="Next page" onClick={() => onPageChange(currentPage + 1)}>
          <ChevronRight size={16} />
        </IconButton>
      </div>
      <div className="hidden items-center gap-2 font-mono text-xs text-slate-400 [html.light_&]:text-[#6E6A63] lg:flex">
        <span>Per page</span>
        {[6, 9, 12].map((size) => (
          <button
            key={size}
            type="button"
            onClick={() => setItemsPerPage(size)}
            className={cn(
              "rounded-lg px-2.5 py-1 text-[11px] font-bold transition",
              itemsPerPage === size
                ? "bg-white/20 text-white [html.light_&]:bg-[#EFECE6] [html.light_&]:text-[#121316]"
                : "text-slate-500 hover:text-slate-300 [html.light_&]:text-[#857F77] [html.light_&]:hover:text-[#181818]"
            )}
          >
            {size}
          </button>
        ))}
      </div>
    </div>
  );
}
