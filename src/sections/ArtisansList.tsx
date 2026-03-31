import { Users, Filter, MapPin } from "lucide-react";
import { ArtisanCard } from "@/components/ArtisanCard";
import type { Artisan } from "@/data/artisans";

interface ArtisansListProps {
  artisans: Artisan[];
  selectedService: string;
  selectedLocation: string;
  searchQuery: string;
}

export function ArtisansList({
  artisans,
  selectedService,
  selectedLocation,
  searchQuery,
}: ArtisansListProps) {
  const hasFilters =
    selectedService !== "All" ||
    selectedLocation !== "All" ||
    searchQuery !== "";

  return (
    <section id="artisans" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                All Artisans
              </h2>
              <p className="text-gray-600">
                {artisans.length} professional{artisans.length !== 1 ? "s" : ""} available
              </p>
            </div>
          </div>

          {/* Active Filters */}
          {hasFilters && (
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-gray-400" />
              <span className="text-sm text-gray-500">Active filters:</span>
              {selectedService !== "All" && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  {selectedService}
                </span>
              )}
              {selectedLocation !== "All" && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {selectedLocation}
                </span>
              )}
              {searchQuery && (
                <span className="px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                  &quot;{searchQuery}&quot;
                </span>
              )}
            </div>
          )}
        </div>

        {/* Artisans Grid */}
        {artisans.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {artisans.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Users className="w-10 h-10 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No artisans found
            </h3>
            <p className="text-gray-600 max-w-md mx-auto">
              Try adjusting your filters or search query to find more artisans.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
