import { useEffect } from 'react';
import { type Property } from '../data/properties';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Star } from 'lucide-react';

// Fix Leaflet's default icon path issues in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapViewProps {
  properties: Property[];
  onPropertyClick: (id: string) => void;
  hoveredPropertyId?: string | null;
  searchCenter?: { lat: number, lng: number } | null;
  searchRadius?: number;
}

// Custom Marker Icon Component/Function
const createCustomIcon = (price: number, isHovered: boolean = false) => {
  const priceText = `₹${(price / 1000).toFixed(0)}K`;
  
  return L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div class="marker-pill ${isHovered ? 'hovered' : ''}">
        <span class="marker-text">${priceText}</span>
      </div>
    `,
    iconSize: [50, 24],
    iconAnchor: [25, 12]
  });
};

// Component to handle dynamic map bounds updates
function MapUpdater({ properties }: { properties: Property[] }) {
  const map = useMap();
  useEffect(() => {
    if (properties.length > 0) {
      const bounds = L.latLngBounds(properties.map(p => [
        p.location?.coordinates?.lat || defaultCenter[0], 
        p.location?.coordinates?.lng || defaultCenter[1]
      ]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [properties, map]);
  return null;
}

export function MapView({ 
  properties, 
  onPropertyClick, 
  hoveredPropertyId,
  searchCenter,
  searchRadius = 3000
}: MapViewProps) {
  // Default center to Indore
  const defaultCenter: [number, number] = [22.7196, 75.8577];

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-sm relative z-0">
      <style>{`
        .custom-map-marker {
          background: none;
          border: none;
        }
        .marker-pill {
          background: white;
          border: 2px solid #B21E35;
          border-radius: 999px;
          padding: 2px 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 12px rgba(0,0,0,0.1);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          white-space: nowrap;
        }
        .marker-pill.hovered {
          background: #B21E35;
          border-color: white;
          transform: scale(1.1) translateY(-2px);
          box-shadow: 0 6px 16px rgba(178, 30, 53, 0.3);
          z-index: 1000;
        }
        .marker-text {
          font-family: 'Outfit', 'Inter', sans-serif;
          font-weight: 700;
          font-size: 12px;
          color: #1c2216;
        }
        .marker-pill.hovered .marker-text {
          color: white;
        }
        .leaflet-popup-content-wrapper {
          padding: 0;
          overflow: hidden;
          border-radius: 12px;
        }
        .leaflet-popup-content {
          margin: 0;
          width: 250px !important;
        }
      `}</style>
      <MapContainer 
        center={properties.length > 0 ? [properties[0].location?.coordinates?.lat || defaultCenter[0], properties[0].location?.coordinates?.lng || defaultCenter[1]] : defaultCenter} 
        zoom={properties.length > 0 ? 13 : 11} 
        style={{ height: '100%', width: '100%', minHeight: '400px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater properties={properties} />
        
        {searchCenter && (
          <Circle
            center={[searchCenter.lat, searchCenter.lng]}
            radius={searchRadius}
            pathOptions={{
              fillColor: '#B21E35',
              fillOpacity: 0.1,
              color: '#B21E35',
              weight: 1,
              dashArray: '5, 10'
            }}
          />
        )}
        
        {properties.map((property) => (
          <Marker 
            key={property.id} 
            position={[property.location?.coordinates?.lat || defaultCenter[0], property.location?.coordinates?.lng || defaultCenter[1]]}
            icon={createCustomIcon(property.price.min, hoveredPropertyId === property.id)}
            zIndexOffset={hoveredPropertyId === property.id ? 1000 : 0}
          >
            <Popup className="p-0 border-none rounded-xl overflow-hidden shadow-xl">
              <div 
                className="cursor-pointer"
                onClick={(e) => {
                  e.stopPropagation();
                  onPropertyClick(property.id);
                }}
              >
                <img 
                  src={property.mainImage} 
                  alt={property.title}
                  className="w-full h-32 object-cover"
                />
                <div className="p-4 bg-white">
                  <h4 className="text-wine-900 font-serif font-medium text-sm line-clamp-1 mb-1">{property.title}</h4>
                  <p className="text-wine-900/50 text-xs line-clamp-1 mb-2">{property.location.address}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-gold-600 font-semibold">₹{property.price.min.toLocaleString('en-IN')}/mo</p>
                    <div className="flex items-center gap-1">
                      <Star className="w-3.5 h-3.5 fill-gold-500 text-gold-500" />
                      <span className="text-wine-900/80 text-xs font-medium">{property.rating.overall}</span>
                    </div>
                  </div>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
