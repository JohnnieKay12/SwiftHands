import { useState, useMemo } from "react";
import { Hero } from "@/sections/Hero";
import { CategoryButtons } from "@/sections/CategoryButtons";
import { FeaturedArtisans } from "@/sections/FeaturedArtisans";
import { ArtisansList } from "@/sections/ArtisansList";
import {
  getFeaturedArtisans,
  filterArtisans,
} from "@/data/artisans";

export function Home() {
  const [selectedService, setSelectedService] = useState("All");
  const [selectedLocation, setSelectedLocation] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredArtisans = useMemo(() => getFeaturedArtisans(), []);
  
  const filteredArtisans = useMemo(
    () => filterArtisans(selectedService, selectedLocation, searchQuery),
    [selectedService, selectedLocation, searchQuery]
  );

  return (
    <main className="min-h-screen bg-gray-50">
      <Hero
        onSearch={setSearchQuery}
        onServiceChange={setSelectedService}
        onLocationChange={setSelectedLocation}
        selectedService={selectedService}
        selectedLocation={selectedLocation}
        searchQuery={searchQuery}
      />
      
      <CategoryButtons
        selectedService={selectedService}
        onServiceChange={setSelectedService}
      />

      {/* Show featured only when no filters are applied */}
      {selectedService === "All" &&
        selectedLocation === "All" &&
        searchQuery === "" && (
          <FeaturedArtisans artisans={featuredArtisans} />
        )}

      <ArtisansList
        artisans={filteredArtisans}
        selectedService={selectedService}
        selectedLocation={selectedLocation}
        searchQuery={searchQuery}
      />
    </main>
  );
}
