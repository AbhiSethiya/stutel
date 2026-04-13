import { useEffect } from 'react';
import { type Property } from '../data/properties';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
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
}

// Component to handle dynamic map bounds updates
function MapUpdater({ properties }: { properties: Property[] }) {
  const map = useMap();
  useEffect(() => {
    if (properties.length > 0) {
      const bounds = L.latLngBounds(properties.map(p => [p.location.coordinates.lat, p.location.coordinates.lng]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [properties, map]);
  return null;
}

export function MapView({ properties, onPropertyClick }: MapViewProps) {
  // Default center to Indore
  const defaultCenter: [number, number] = [22.7196, 75.8577];

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-sm relative z-0">
      <MapContainer 
        center={properties.length > 0 ? [properties[0].location.coordinates.lat, properties[0].location.coordinates.lng] : defaultCenter} 
        zoom={properties.length > 0 ? 13 : 11} 
        style={{ height: '100%', width: '100%', minHeight: '400px' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater properties={properties} />
        
        {properties.map((property) => (
          <Marker 
            key={property.id} 
            position={[property.location.coordinates.lat, property.location.coordinates.lng]}
          >
            <Popup className="p-0 border-none rounded-xl overflow-hidden shadow-xl min-w-[200px]">
              <div 
                className="cursor-pointer -m-[14px]"
                onClick={(e) => {
                  e.stopPropagation();
                  onPropertyClick(property.id);
                }}
              >
                <img 
                  src={property.mainImage} 
                  alt={property.title}
                  className="w-full h-28 object-cover rounded-t-lg"
                />
                <div className="p-3 bg-white">
                  <h4 className="text-wine-900 font-medium text-sm line-clamp-1 mb-1">{property.title}</h4>
                  <p className="text-gold-600 font-semibold">₹{property.price.min.toLocaleString('en-IN')}/mo</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                    <span className="text-wine-900/80 text-xs">{property.rating.overall}</span>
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
