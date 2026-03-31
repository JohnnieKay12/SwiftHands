import { useParams, Link, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import {
  ArrowLeft,
  Phone,
  MessageCircle,
  MapPin,
  Star,
  Wrench,
  CheckCircle,
  Image as ImageIcon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { getArtisanById, artisans } from "@/data/artisans";
import {
  Dialog,
  DialogContent,
  DialogTrigger,
} from "@/components/ui/dialog";

export function Profile() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const artisan = getArtisanById(Number(id));

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!artisan) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 bg-gray-200 rounded-full flex items-center justify-center mx-auto mb-6">
            <Wrench className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Artisan Not Found
          </h1>
          <p className="text-gray-600 mb-6">
            The artisan you&apos;re looking for doesn&apos;t exist.
          </p>
          <Button asChild className="bg-emerald-600 hover:bg-emerald-700">
            <Link to="/">Go Back Home</Link>
          </Button>
        </div>
      </div>
    );
  }

  // Get related artisans (same service, excluding current)
  const relatedArtisans = artisans
    .filter((a) => a.service === artisan.service && a.id !== artisan.id)
    .slice(0, 3);

  return (
    <main className="min-h-screen bg-gray-50 pt-16">
      {/* Back Button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-gray-600 hover:text-emerald-600 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span className="font-medium">Back to Artisans</span>
        </button>
      </div>

      {/* Cover Image */}
      <div className="relative h-64 sm:h-80 lg:h-96">
        <img
          src={artisan.coverImage}
          alt={`${artisan.name} cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* Profile Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-24 sm:-mt-32 mb-12">
          <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-8">
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Left Column - Profile Info */}
              <div className="lg:w-1/3">
                {/* Profile Image */}
                <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl border-4 border-white shadow-lg overflow-hidden mb-6 -mt-20 sm:-mt-28 bg-white">
                  <img
                    src={artisan.profileImage}
                    alt={artisan.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Name & Badge */}
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-2">
                    <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                      {artisan.name}
                    </h1>
                    {artisan.featured && (
                      <Badge className="bg-amber-500 hover:bg-amber-600 text-white border-0">
                        <Star className="w-3 h-3 fill-current mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  <p className="text-emerald-600 font-semibold text-lg">
                    {artisan.service}
                  </p>
                </div>

                {/* Location */}
                <div className="flex items-center gap-2 text-gray-600 mb-6">
                  <MapPin className="w-5 h-5 text-emerald-500" />
                  <span>{artisan.location}, Lagos, Nigeria</span>
                </div>

                {/* Contact Buttons */}
                <div className="space-y-3">
                  <Button
                    className="w-full bg-emerald-600 hover:bg-emerald-700 h-12 text-base"
                    asChild
                  >
                    <a
                      href={artisan.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2"
                    >
                      <MessageCircle className="w-5 h-5" />
                      Chat on WhatsApp
                    </a>
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full border-gray-200 hover:bg-gray-50 h-12 text-base"
                    asChild
                  >
                    <a
                      href={`tel:${artisan.phone}`}
                      className="flex items-center justify-center gap-2"
                    >
                      <Phone className="w-5 h-5 text-emerald-600" />
                      <span className="text-gray-700">Call {artisan.phone}</span>
                    </a>
                  </Button>
                </div>

                {/* Trust Badges */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>Verified Professional</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>Quick Response Time</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-600">
                      <CheckCircle className="w-4 h-4 text-emerald-500" />
                      <span>Quality Guaranteed</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column - Bio & Gallery */}
              <div className="lg:w-2/3">
                {/* About Section */}
                <div className="mb-10">
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Wrench className="w-5 h-5 text-emerald-500" />
                    About
                  </h2>
                  <p className="text-gray-600 leading-relaxed text-lg">
                    {artisan.fullBio}
                  </p>
                </div>

                {/* Gallery Section */}
                <div>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <ImageIcon className="w-5 h-5 text-emerald-500" />
                    Work Gallery
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                    {artisan.galleryImages.map((image, index) => (
                      <Dialog key={index}>
                        <DialogTrigger asChild>
                          <button className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-100">
                            <img
                              src={image}
                              alt={`${artisan.name} work ${index + 1}`}
                              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors" />
                          </button>
                        </DialogTrigger>
                        <DialogContent className="max-w-4xl p-0 overflow-hidden bg-black/90 border-0">
                          <img
                            src={image}
                            alt={`${artisan.name} work ${index + 1}`}
                            className="w-full h-auto max-h-[80vh] object-contain"
                          />
                        </DialogContent>
                      </Dialog>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Artisans */}
        {relatedArtisans.length > 0 && (
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
              More {artisan.service}s
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedArtisans.map((related) => (
                <Link
                  key={related.id}
                  to={`/profile/${related.id}`}
                  className="group bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all"
                >
                  <div className="relative h-48">
                    <img
                      src={related.coverImage}
                      alt={related.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <div className="absolute bottom-4 left-4 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl border-2 border-white overflow-hidden">
                        <img
                          src={related.profileImage}
                          alt={related.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h3 className="text-white font-semibold">
                          {related.name}
                        </h3>
                        <p className="text-white/80 text-sm">
                          {related.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
