import { useMemo } from "react";
import { CategoryButtons } from "@/sections/CategoryButtons";
import { ArtisansList } from "@/sections/ArtisansList";
import { filterArtisans } from "@/data/artisans";
import { useSearchParams } from "react-router-dom";

export function Artisans() {
    const [searchParams, setSearchParams] = useSearchParams();

    // ✅ Derive state directly from URL
    const searchQuery = searchParams.get("search") || "";
    const selectedService = searchParams.get("service") || "All";
    const selectedLocation = searchParams.get("location") || "All";

    const handleServiceChange = (service: string) => {
        const next = new URLSearchParams(searchParams);

        if (service === "All") {
            next.delete("service");
        } else {
            next.set("service", service);
        }

        setSearchParams(next);
    };

    // ✅ Filter artisans
    const filteredArtisans = useMemo(
        () => filterArtisans(selectedService, selectedLocation, searchQuery),
        [selectedService, selectedLocation, searchQuery]
    );

    return (
        <main className="min-h-screen bg-gray-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 mb-6">
            <h1 className="text-3xl font-bold">Find Artisans</h1>
        </div>

        <CategoryButtons
            selectedService={selectedService}
            onServiceChange={handleServiceChange}
        />

        <ArtisansList
            artisans={filteredArtisans}
            selectedService={selectedService}
            selectedLocation={selectedLocation}
            searchQuery={searchQuery}
        />
        </main>
    );
}