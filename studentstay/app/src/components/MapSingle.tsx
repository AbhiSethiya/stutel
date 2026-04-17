import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { type Property } from '../data/properties';
import { Navigation } from 'lucide-react';

// Fix Leaflet's default icon path issues in React
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface MapSingleProps {
  property: Property;
}

export function MapSingle({ property }: MapSingleProps) {
  const coords = property.location?.coordinates || { lat: 22.7196, lng: 75.8577 };
  const position: [number, number] = [coords.lat, coords.lng];

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${position[0]},${position[1]}`;
    window.open(url, '_blank');
  };

  return (
    <div className="w-full space-y-4">
      <div className="w-full h-[350px] sm:h-[400px] rounded-xl overflow-hidden relative border border-gold-500/10 shadow-sm z-0">
        <MapContainer 
          center={position} 
          zoom={15} 
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <Marker position={position}>
            <Popup>
              <div className="p-1">
                <p className="font-serif font-medium text-wine-900">{property.title}</p>
                <p className="text-xs text-wine-900/60">{property.location.address}</p>
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>

      <button
        onClick={handleGetDirections}
        className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gold-500/10 border border-gold-500/20 text-wine-900 rounded-lg hover:bg-gold-500/20 transition-colors text-sm font-medium"
      >
        <Navigation className="w-4 h-4 text-gold-500" />
        Get Directions in Google Maps
      </button>
    </div>
  );
}
