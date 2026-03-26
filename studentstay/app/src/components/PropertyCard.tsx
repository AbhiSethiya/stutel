import { useState } from 'react';
import { type Property } from '../data/properties';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  MapPin, 
  Star, 
  Wifi, 
  Shield, 
  Droplets, 
  Wind,
  Heart,
  Check
} from 'lucide-react';
import { toast } from 'sonner';

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
}

const amenityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-4 h-4" />,
  '24/7 Security': <Shield className="w-4 h-4" />,
  'All Bills Included': <Droplets className="w-4 h-4" />,
  'Air Conditioning': <Wind className="w-4 h-4" />,
};

export function PropertyCard({ property, onClick }: PropertyCardProps) {
  const [isSaved, setIsSaved] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Removed from saved' : 'Added to saved properties');
  };

  const formatPrice = (price: number, period: string) => {
    return `₹${price.toLocaleString('en-IN')}/${period === 'month' ? 'mo' : period}`;
  };

  return (
    <div 
      onClick={onClick}
      className="group bg-white/80 rounded-xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-gold-500/5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.mainImage}
          alt={property.title}
          onLoad={() => setImageLoaded(true)}
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gold-500/5 animate-pulse" />
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {property.featured && (
            <Badge className="bg-gold-500 text-wine-100 font-medium">
              Featured
            </Badge>
          )}
          {property.availability.instantBook && (
            <Badge className="bg-green-500 text-wine-900 font-medium">
              <Check className="w-3 h-3 mr-1" />
              Instant Book
            </Badge>
          )}
        </div>

        {/* Save Button */}
        <button
          onClick={handleSave}
          className="absolute top-3 right-3 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center transition-all hover:bg-black/70"
        >
          <Heart className={`w-5 h-5 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-wine-900'}`} />
        </button>

        {/* Verified Badge */}
        {property.verified && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full">
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
              <Check className="w-2.5 h-2.5 text-wine-900" />
            </div>
            <span className="text-xs text-wine-900">Verified</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Type & Rating */}
        <div className="flex items-center justify-between mb-2">
          <span className="text-gold-400 text-sm capitalize">{property.type} Room</span>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
            <span className="text-wine-900 text-sm">{property.rating.overall}</span>
            <span className="text-wine-900/40 text-sm">({property.rating.totalReviews})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-wine-900 font-serif text-lg mb-2 line-clamp-1 group-hover:text-gold-400 transition-colors">
          {property.title}
        </h3>

        {/* Location */}
        <div className="flex items-center gap-1 text-wine-900/60 text-sm mb-3">
          <MapPin className="w-4 h-4" />
          <span className="line-clamp-1">{property.location.address}</span>
        </div>

        {/* Features */}
        <div className="flex flex-wrap gap-2 mb-4">
          {property.features.slice(0, 3).map((feature, idx) => (
            <span 
              key={idx}
              className="text-xs text-wine-900/60 bg-gold-500/5 px-2 py-1 rounded"
            >
              {feature}
            </span>
          ))}
        </div>

        {/* Amenities Preview */}
        <div className="flex gap-3 mb-4">
          {property.amenities.slice(0, 4).map((amenity, idx) => (
            <div 
              key={idx}
              className="w-8 h-8 bg-gold-500/5 rounded-lg flex items-center justify-center text-wine-900/60"
              title={amenity.name}
            >
              {amenityIcons[amenity.name] || <Check className="w-4 h-4" />}
            </div>
          ))}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between pt-4 border-t border-gold-500/10">
          <div>
            <span className="text-2xl font-serif text-wine-900">
              {formatPrice(property.price.min, property.price.period)}
            </span>
            {property.price.min !== property.price.max && (
              <span className="text-wine-900/60 text-sm"> - {formatPrice(property.price.max, property.price.period)}</span>
            )}
          </div>
          <Button 
            size="sm"
            className="bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium"
            onClick={(e) => {
              e.stopPropagation();
              onClick();
            }}
          >
            View Details
          </Button>
        </div>
      </div>
    </div>
  );
}
