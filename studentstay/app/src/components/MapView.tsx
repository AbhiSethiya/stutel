import { useState } from 'react';
import { type Property } from '../data/properties';
import { MapPin, Star, X } from 'lucide-react';
import { Badge } from './ui/badge';

interface MapViewProps {
  properties: Property[];
  onPropertyClick: (id: string) => void;
}

// Simulated map component - in production, you'd use Google Maps, Mapbox, or Leaflet
export function MapView({ properties, onPropertyClick }: MapViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [hoveredProperty, setHoveredProperty] = useState<string | null>(null);

  // Calculate relative positions for demo purposes
  const getMarkerPosition = (index: number) => {
    const positions = [
      { left: '20%', top: '30%' },
      { left: '45%', top: '25%' },
      { left: '70%', top: '35%' },
      { left: '30%', top: '55%' },
      { left: '55%', top: '60%' },
      { left: '75%', top: '50%' },
    ];
    return positions[index % positions.length];
  };

  return (
    <div className="relative w-full h-full bg-[#EFE9E1] rounded-xl overflow-hidden">
      {/* Map Background - Simulated with a gradient and grid */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%),
            repeating-linear-gradient(
              0deg,
              transparent,
              transparent 49px,
              rgba(255,255,255,0.03) 50px
            ),
            repeating-linear-gradient(
              90deg,
              transparent,
              transparent 49px,
              rgba(255,255,255,0.03) 50px
            )
          `,
        }}
      >
        {/* Simulated Roads */}
        <svg className="absolute inset-0 w-full h-full opacity-20">
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="white" strokeWidth="2" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="white" strokeWidth="2" />
          <line x1="25%" y1="0" x2="25%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="75%" y1="0" x2="75%" y2="100%" stroke="white" strokeWidth="1" />
          <line x1="0" y1="25%" x2="100%" y2="25%" stroke="white" strokeWidth="1" />
          <line x1="0" y1="75%" x2="100%" y2="75%" stroke="white" strokeWidth="1" />
        </svg>

        {/* University Marker */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        >
          <div className="relative">
            <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/30">
              <span className="text-wine-900 text-xs font-bold">UNI</span>
            </div>
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-blue-500" />
          </div>
          <div className="absolute top-14 left-1/2 -translate-x-1/2 whitespace-nowrap">
            <span className="bg-blue-500 text-wine-900 text-xs px-2 py-1 rounded">University</span>
          </div>
        </div>

        {/* Property Markers */}
        {properties.map((property, index) => {
          const position = getMarkerPosition(index);
          const isHovered = hoveredProperty === property.id;
          const isSelected = selectedProperty?.id === property.id;

          return (
            <div
              key={property.id}
              className="absolute transition-all duration-300 cursor-pointer"
              style={{ left: position.left, top: position.top }}
              onMouseEnter={() => setHoveredProperty(property.id)}
              onMouseLeave={() => setHoveredProperty(null)}
              onClick={() => {
                setSelectedProperty(property);
              }}
            >
              <div className={`relative transition-transform ${isHovered || isSelected ? 'scale-110' : ''}`}>
                {/* Price Badge */}
                <div 
                  className={`
                    px-3 py-2 rounded-lg shadow-lg font-medium text-sm whitespace-nowrap
                    transition-all duration-300
                    ${isSelected 
                      ? 'bg-gold-500 text-wine-100' 
                      : isHovered 
                        ? 'bg-wine-100 text-wine-900' 
                        : 'bg-white/80 text-wine-900 border border-gold-500/20'
                    }
                  `}
                >
                  ₹{property.price.min.toLocaleString('en-IN')}/mo
                </div>
                
                {/* Pin */}
                <div 
                  className={`
                    absolute -bottom-2 left-1/2 -translate-x-1/2 w-0 h-0 
                    border-l-8 border-r-8 border-t-8 border-transparent
                    ${isSelected ? 'border-t-gold-500' : isHovered ? 'border-t-white' : 'border-t-[#1a1a1a]'}
                  `} 
                />

                {/* Hover/Selected Card */}
                {(isHovered || isSelected) && !selectedProperty && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-white/80 rounded-xl overflow-hidden shadow-xl border border-gold-500/10 z-10">
                    <img 
                      src={property.mainImage} 
                      alt={property.title}
                      className="w-full h-32 object-cover"
                    />
                    <div className="p-3">
                      <h4 className="text-wine-900 font-medium text-sm line-clamp-1">{property.title}</h4>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                        <span className="text-wine-900/80 text-xs">{property.rating.overall}</span>
                        <span className="text-wine-900/40 text-xs">({property.rating.totalReviews})</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Property Panel */}
      {selectedProperty && (
        <div className="absolute right-4 top-4 bottom-4 w-80 bg-white/80 rounded-xl overflow-hidden shadow-2xl border border-gold-500/10 z-20">
          <div className="relative h-48">
            <img 
              src={selectedProperty.mainImage} 
              alt={selectedProperty.title}
              className="w-full h-full object-cover"
            />
            <button
              onClick={() => setSelectedProperty(null)}
              className="absolute top-3 right-3 w-8 h-8 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-wine-900 hover:bg-black/70"
            >
              <X className="w-4 h-4" />
            </button>
            {selectedProperty.featured && (
              <Badge className="absolute top-3 left-3 bg-gold-500 text-wine-100">
                Featured
              </Badge>
            )}
          </div>
          
          <div className="p-5 overflow-y-auto h-[calc(100%-12rem)]">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-gold-400 text-sm capitalize">{selectedProperty.type}</span>
              <span className="text-wine-900/30">•</span>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-gold-500 text-gold-500" />
                <span className="text-wine-900 text-sm">{selectedProperty.rating.overall}</span>
              </div>
            </div>
            
            <h3 className="text-wine-900 font-serif text-xl mb-2">{selectedProperty.title}</h3>
            
            <div className="flex items-center gap-1 text-wine-900/60 text-sm mb-4">
              <MapPin className="w-4 h-4" />
              <span className="line-clamp-1">{selectedProperty.location.address}</span>
            </div>
            
            <p className="text-wine-900/60 text-sm mb-4 line-clamp-3">
              {selectedProperty.shortDescription}
            </p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {selectedProperty.features.slice(0, 3).map((feature, idx) => (
                <span key={idx} className="text-xs text-wine-900/60 bg-gold-500/5 px-2 py-1 rounded">
                  {feature}
                </span>
              ))}
            </div>
            
            <div className="flex items-center justify-between pt-4 border-t border-gold-500/10">
              <div>
                <span className="text-2xl font-serif text-wine-900">
                  ₹{selectedProperty.price.min.toLocaleString('en-IN')}
                </span>
                <span className="text-wine-900/60 text-sm">/month</span>
              </div>
              <button
                onClick={() => onPropertyClick(selectedProperty.id)}
                className="px-6 py-2 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium rounded-lg transition-colors"
              >
                View Details
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute left-4 bottom-4 bg-white/80/90 backdrop-blur-sm rounded-lg p-4 border border-gold-500/10">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-4 h-4 bg-blue-500 rounded-full" />
          <span className="text-wine-900/80 text-sm">University</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-4 h-4 bg-white/80 border border-gold-500/20 rounded" />
          <span className="text-wine-900/80 text-sm">Property</span>
        </div>
      </div>
    </div>
  );
}
