import { Scissors, Shirt, CreditCard, Droplets, Zap, Sparkles, Car } from "lucide-react";
import { services } from "@/data/artisans";

interface CategoryButtonsProps {
  selectedService: string;
  onServiceChange: (service: string) => void;
}

const serviceIcons: Record<string, React.ReactNode> = {
  All: <Sparkles className="w-5 h-5" />,
  Barber: <Scissors className="w-5 h-5" />,
  Tailor: <Shirt className="w-5 h-5" />,
  "POS Agent": <CreditCard className="w-5 h-5" />,
  Plumber: <Droplets className="w-5 h-5" />,
  Electrician: <Zap className="w-5 h-5" />,
  "Hair Stylist": <Sparkles className="w-5 h-5" />,
  Mechanic: <Car className="w-5 h-5" />,
};

export function CategoryButtons({
  selectedService,
  onServiceChange,
}: CategoryButtonsProps) {
  return (
    <section className="py-8 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 overflow-x-auto pb-2 scrollbar-hide">
          <span className="text-sm font-medium text-gray-500 whitespace-nowrap">
            Filter by:
          </span>
          {services.map((service) => (
            <button
              key={service}
              onClick={() => onServiceChange(service)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                selectedService === service
                  ? "bg-emerald-600 text-white shadow-lg shadow-emerald-600/25"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {serviceIcons[service]}
              {service}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
