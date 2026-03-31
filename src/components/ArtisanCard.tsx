import { Link } from "react-router-dom";
import { Phone, MessageCircle, Star, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { Artisan } from "@/data/artisans";

interface ArtisanCardProps {
  artisan: Artisan;
}

export function ArtisanCard({ artisan }: ArtisanCardProps) {
  return (
    <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white">
      {/* Cover Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={artisan.coverImage}
          alt={`${artisan.name} cover`}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* Featured Badge */}
        {artisan.featured && (
          <Badge className="absolute top-3 left-3 bg-amber-500 hover:bg-amber-600 text-white border-0 flex items-center gap-1">
            <Star className="w-3 h-3 fill-current" />
            Featured
          </Badge>
        )}

        {/* Profile Image */}
        <div className="absolute -bottom-8 left-4">
          <div className="w-20 h-20 rounded-2xl border-4 border-white overflow-hidden shadow-lg">
            <img
              src={artisan.profileImage}
              alt={artisan.name}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </div>

      <CardContent className="pt-10 pb-5 px-5">
        {/* Name & Service */}
        <div className="mb-2">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-emerald-600 transition-colors">
            {artisan.name}
          </h3>
          <p className="text-sm font-medium text-emerald-600">{artisan.service}</p>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-gray-500 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span>{artisan.location}, Lagos</span>
        </div>

        {/* Short Bio */}
        <p className="text-gray-600 text-sm line-clamp-2 mb-4">
          {artisan.shortBio}
        </p>

        {/* Action Buttons */}
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1 border-gray-200 hover:bg-gray-50"
            asChild
          >
            <a href={`tel:${artisan.phone}`} className="flex items-center justify-center gap-2">
              <Phone className="w-4 h-4 text-emerald-600" />
              <span className="text-gray-700">Call</span>
            </a>
          </Button>
          <Button
            size="sm"
            className="flex-1 bg-emerald-600 hover:bg-emerald-700"
            asChild
          >
            <a
              href={artisan.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp</span>
            </a>
          </Button>
        </div>

        {/* View Profile Link */}
        <Link
          to={`/profile/${artisan.id}`}
          className="block text-center mt-4 text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors"
        >
          View Full Profile →
        </Link>
      </CardContent>
    </Card>
  );
}
