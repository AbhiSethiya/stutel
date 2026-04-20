import { useState, memo } from 'react';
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
  Check,
  Navigation
} from 'lucide-react';
import { toast } from 'sonner';
import { calculateDistance } from '../lib/utils';
import { useSaved } from '../context/SavedContext';

interface PropertyCardProps {
  property: Property;
  onClick: () => void;
  searchCenter?: { lat: number; lng: number } | null;
  searchCenterName?: string | null;
}

const amenityIcons: Record<string, React.ReactNode> = {
  'WiFi': <Wifi className="w-4 h-4" />,
  '24/7 Security': <Shield className="w-4 h-4" />,
  'All Bills Included': <Droplets className="w-4 h-4" />,
  'Air Conditioning': <Wind className="w-4 h-4" />,
};

export const PropertyCard = memo(function PropertyCard({ property, onClick, searchCenter, searchCenterName }: PropertyCardProps) {
  const { isSaved: isSavedGlobal, toggleSave } = useSaved();
  const isSaved = isSavedGlobal(property.id);
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleSave = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleSave(property.id);
    toast.success(isSaved ? 'Removed from saved' : 'Added to saved properties');
  };

  const fallbackImage = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=2000';

  const formatPrice = (price: number, period: string) => {
    return `₹${(price || 0).toLocaleString('en-IN')}/${period === 'month' ? 'mo' : (period || 'mo')}`;
  };

  // Calculate distance
  let distanceText: string | null = null;
  if (searchCenter && property.location?.coordinates) {
    const dist = calculateDistance(
      searchCenter.lat,
      searchCenter.lng,
      property.location.coordinates.lat,
      property.location.coordinates.lng
    );
    if (dist < 1) {
      distanceText = `${Math.round(dist * 1000)}m`;
    } else {
      distanceText = `${dist.toFixed(1)}km`;
    }
  }

  return (
    <div 
      onClick={onClick}
      className="group bg-white/80 rounded-xl overflow-hidden border border-gold-500/10 hover:border-gold-500/30 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-gold-500/5"
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-gold-500/5">
        <img
          src={property.mainImage || (property.images && property.images[0]) || fallbackImage}
          alt={property.title}
          onLoad={() => setImageLoaded(true)}
          loading="lazy"
          className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
        />
        {!imageLoaded && (
          <div className="absolute inset-0 bg-gold-100 animate-pulse" />
        )}
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {property.featured && (
            <Badge className="bg-gold-500 text-wine-100 font-medium">
              Featured
            </Badge>
          )}
          {property.availability?.instantBook && (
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
          <Heart className={`w-5 h-5 transition-colors ${isSaved ? 'fill-red-500 text-red-500' : 'text-white'}`} />
        </button>

        {/* Verified Badge */}
        {property.verified && (
          <div className="absolute bottom-3 left-3 flex items-center gap-1 bg-black/60 backdrop-blur-sm px-2 py-1 rounded-full border border-white/10">
            <div className="w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center shadow-sm">
              <Check className="w-2.5 h-2.5 text-white" />
            </div>
            <span className="text-[10px] text-white font-medium uppercase tracking-wider">Verified</span>
          </div>
        )}

        {/* Distance Badge — shown when a university is selected */}
        {distanceText && (
          <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-wine-900/80 backdrop-blur-sm text-gold-400 px-2.5 py-1 rounded-full border border-gold-500/20">
            <Navigation className="w-3 h-3" />
            <span className="text-[11px] font-bold">{distanceText}</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Type & Rating */}
        <div className="flex items-center justify-between mb-2 text-[10px] uppercase tracking-widest font-semibold">
          <span className="text-gold-500">{property.type || 'Shared'} Room</span>
          <div className="flex items-center gap-1 bg-gold-500/10 px-1.5 py-0.5 rounded text-gold-600">
            <Star className="w-3 h-3 fill-current" />
            <span>{property.rating?.overall || '0.0'}</span>
            <span className="opacity-60 font-normal">({property.rating?.totalReviews || 0})</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-wine-900 font-serif text-lg mb-2 line-clamp-1 group-hover:text-gold-500 transition-colors">
          {property.title}
        </h3>

        {/* Location + Distance */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-1 text-wine-900/40 text-xs">
            <MapPin className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">{property.location?.address || 'Indore'}</span>
          </div>
          {distanceText && searchCenterName && (
            <span className="text-[10px] text-gold-600 font-semibold flex items-center gap-1 flex-shrink-0 ml-2">
              <Navigation className="w-3 h-3" />
              {distanceText} from {searchCenterName.split(' ')[0]}
            </span>
          )}
        </div>

        {/* Features Preview */}
        <div className="flex flex-wrap gap-1.5 mb-5">
          {(property.features || []).slice(0, 2).map((feature, idx) => (
            <span 
              key={idx}
              className="text-[10px] text-wine-900/60 bg-white border border-gold-500/10 px-2 py-0.5 rounded shadow-sm"
            >
              {feature}
            </span>
          ))}
          {(!property.features || property.features.length === 0) && (
            <span className="text-[10px] text-wine-900/40 bg-white/50 border border-dashed border-wine-900/10 px-2 py-0.5 rounded">
              Standard Amenities
            </span>
          )}
        </div>

        {/* Amenities Icons */}
        <div className="flex gap-2.5 mb-6 border-b border-wine-900/5 pb-4">
          {(property.amenities || []).slice(0, 4).map((amenity, idx) => (
            <div 
              key={idx}
              className="w-8 h-8 bg-wine-900/[0.03] rounded-lg flex items-center justify-center text-wine-900/40 hover:text-wine-900/60 hover:bg-wine-900/[0.05] transition-colors"
              title={amenity.name}
            >
              {amenityIcons[amenity.name] || <Check className="w-3.5 h-3.5" />}
            </div>
          ))}
          {(!property.amenities || property.amenities.length === 0) && (
             <div className="flex items-center gap-1.5 text-wine-900/30">
               <div className="w-8 h-8 rounded-lg border border-dashed border-wine-900/10 flex items-center justify-center opacity-50"><Check className="w-3.5 h-3.5"/></div>
               <span className="text-[10px]">Essentials Included</span>
             </div>
          )}
        </div>

        {/* Price & CTA */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-wine-900/40 text-[9px] uppercase tracking-widest font-bold mb-0.5">Starting at</span>
            <span className="text-xl font-serif text-wine-900 leading-none">
              {formatPrice(property.price?.min || 0, property.price?.period || 'mo')}
            </span>
          </div>
          <Button 
            size="sm"
            className="bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium px-4 rounded-lg transform transition-transform active:scale-95 shadow-lg shadow-gold-500/10"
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
});
