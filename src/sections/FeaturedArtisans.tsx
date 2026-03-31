import { Star } from "lucide-react";
import { ArtisanCard } from "@/components/ArtisanCard";
import type { Artisan } from "@/data/artisans";

interface FeaturedArtisansProps {
  artisans: Artisan[];
}

export function FeaturedArtisans({ artisans }: FeaturedArtisansProps) {
  if (artisans.length === 0) return null;

  return (
    <section className="py-16 bg-gradient-to-b from-emerald-50/50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex items-center gap-3 mb-8">
          <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center">
            <Star className="w-6 h-6 text-white fill-current" />
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Featured Artisans
            </h2>
            <p className="text-gray-600">
              Top-rated professionals recommended by our community
            </p>
          </div>
        </div>

        {/* Artisans Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {artisans.map((artisan) => (
            <ArtisanCard key={artisan.id} artisan={artisan} />
          ))}
        </div>
      </div>
    </section>
  );
}
