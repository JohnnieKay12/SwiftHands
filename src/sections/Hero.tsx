import { useState } from "react";
import { Search, MapPin, Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { services, locations } from "@/data/artisans";
import { useNavigate } from "react-router-dom";

interface HeroProps {
  onSearch: (query: string) => void;
  onServiceChange: (service: string) => void;
  onLocationChange: (location: string) => void;
  selectedService: string;
  selectedLocation: string;
  searchQuery: string;
}

export function Hero({
  // onSearch,
  onServiceChange,
  onLocationChange,
  selectedService,
  selectedLocation,
  searchQuery,
}: HeroProps) {
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const navigate = useNavigate();

  const handleSearch = () => {
    navigate(
      `/artisans?search=${localSearch}&service=${selectedService}&location=${selectedLocation}`
    );
  };
  // const handleSearch = () => {
  //   onSearch(localSearch);
  //   // Scroll to artisans section
  //   document.getElementById("artisans")?.scrollIntoView({ behavior: "smooth" });
  // };

  return (
    <section className="relative min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://picsum.photos/1920/1080"
          alt="Artisan at work"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900/90 via-gray-900/70 to-gray-900/50" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 pt-32">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-6">
            <Wrench className="w-4 h-4 text-emerald-400" />
            <span className="text-white/90 text-sm font-medium">
              Connecting You to Local Professionals
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Find Trusted{" "}
            <span className="text-emerald-400">Artisans</span> Near You
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-white/80 mb-10 max-w-xl">
            Connect instantly with skilled professionals in your area. From
            barbers to plumbers, find the right expert for your needs.
          </p>

          {/* Search Box */}
          <div className="bg-white rounded-2xl shadow-2xl p-4 sm:p-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Search Input */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <Input
                  placeholder="Search artisans..."
                  value={localSearch}
                  onChange={(e) => {
                    setLocalSearch(e.target.value)
                    // onSearch(e.target.value);
                  }}
                  onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                  className="pl-10 h-12 border-gray-200 focus:border-emerald-500 focus:ring-emerald-500"
                />
              </div>

              {/* Service Select */}
              <Select value={selectedService} onValueChange={onServiceChange}>
                <SelectTrigger className="h-12 border-gray-200">
                  <Wrench className="w-5 h-5 text-gray-400 mr-2" />
                  <SelectValue placeholder="Select service" />
                </SelectTrigger>
                <SelectContent>
                  {services.map((service) => (
                    <SelectItem key={service} value={service}>
                      {service}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Location Select */}
              <Select value={selectedLocation} onValueChange={onLocationChange}>
                <SelectTrigger className="h-12 border-gray-200">
                  <MapPin className="w-5 h-5 text-gray-400 mr-2" />
                  <SelectValue placeholder="Select location" />
                </SelectTrigger>
                <SelectContent>
                  {locations.map((location) => (
                    <SelectItem key={location} value={location}>
                      {location === "All" ? "All Locations" : `${location}, Lagos`}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Search Button */}
              <Button
                onClick={handleSearch}
                className="h-12 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold"
              >
                <Search className="w-5 h-5 mr-2" />
                Find Artisans
              </Button>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="flex flex-wrap gap-8 mt-10">
            <div className="text-center">
              <div className="text-3xl font-bold text-white">15+</div>
              <div className="text-white/70 text-sm">Verified Artisans</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">7</div>
              <div className="text-white/70 text-sm">Service Categories</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-white">6</div>
              <div className="text-white/70 text-sm">Lagos Locations</div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
