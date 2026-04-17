import { useCallback, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF } from '@react-google-maps/api';
import { type Property } from '../data/properties';
import { MapPin, Navigation } from 'lucide-react';

interface GoogleMapSingleProps {
  property: Property;
}

// Same design-system styled map
const mapStyles: google.maps.MapTypeStyle[] = [
  { elementType: 'geometry', stylers: [{ color: '#f5f0eb' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#57473A' }] },
  { featureType: 'road', elementType: 'geometry', stylers: [{ color: '#e8e0d8' }] },
  { featureType: 'road', elementType: 'geometry.stroke', stylers: [{ color: '#d5cdc4' }] },
  { featureType: 'road.highway', elementType: 'geometry', stylers: [{ color: '#d5cdc4' }] },
  { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#c8dde6' }] },
  { featureType: 'water', elementType: 'labels.text.fill', stylers: [{ color: '#73A1B2' }] },
  { featureType: 'poi.park', elementType: 'geometry', stylers: [{ color: '#d4e0c8' }] },
  { featureType: 'poi', elementType: 'labels.text.fill', stylers: [{ color: '#6E8658' }] },
  { featureType: 'poi.business', stylers: [{ visibility: 'off' }] },
];

const containerStyle = {
  width: '100%',
  height: '100%',
};

// Nearby place type to icon color mapping
const placeTypeColors: Record<string, string> = {
  university: '#6E8658',
  hospital: '#e74c3c',
  restaurant: '#f39c12',
  transport: '#3498db',
  shopping: '#9b59b6',
  default: '#73A1B2',
};

export function GoogleMapSingle({ property }: GoogleMapSingleProps) {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const INDORE_CENTER = { lat: 22.7196, lng: 75.8577 };

  const center = useMemo(() => ({
    lat: property.location?.coordinates?.lat || INDORE_CENTER.lat,
    lng: property.location?.coordinates?.lng || INDORE_CENTER.lng,
  }), [property]);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  const onLoad = useCallback((_map: google.maps.Map) => {
    // Map loaded
  }, []);

  const onUnmount = useCallback(() => {
    // Map unmounted
  }, []);

  const mapOptions: google.maps.MapOptions = useMemo(() => ({
    styles: mapStyles,
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: true,
    fullscreenControl: true,
    clickableIcons: true,
  }), []);

  const handleGetDirections = () => {
    const url = `https://www.google.com/maps/dir/?api=1&destination=${center.lat},${center.lng}`;
    window.open(url, '_blank');
  };

  // Fallback when no API key
  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE') {
    return (
      <div className="w-full h-full min-h-[300px] rounded-lg bg-gradient-to-br from-gold-100/50 to-wine-100/30 border border-gold-500/10 flex flex-col items-center justify-center gap-3 p-6">
        <MapPin className="w-12 h-12 text-gold-500" />
        <p className="text-wine-900 font-medium text-center">{property.location?.address || 'Indore Region'}</p>
        <p className="text-wine-900/60 text-sm text-center">
          {property.location?.city || 'Indore'}, {property.location?.state || 'MP'} {property.location?.zipCode || ''}
        </p>
        <button
          onClick={handleGetDirections}
          className="mt-2 flex items-center gap-2 px-4 py-2 bg-gold-500 text-wine-100 rounded-lg hover:bg-gold-600 transition-colors text-sm font-medium"
        >
          <Navigation className="w-4 h-4" />
          Get Directions
        </button>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-gold-100/30 rounded-lg">
        <p className="text-wine-900/60 text-sm">Failed to load map</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full min-h-[300px] flex items-center justify-center bg-gold-100/30 rounded-lg">
        <div className="w-8 h-8 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="w-full space-y-3">
      <div className="w-full h-[350px] sm:h-[400px] rounded-lg overflow-hidden relative">
        <GoogleMap
          mapContainerStyle={containerStyle}
          center={center}
          zoom={15}
          onLoad={onLoad}
          onUnmount={onUnmount}
          options={mapOptions}
        >
          {/* Main property marker */}
          <MarkerF
            position={center}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              fillColor: '#6E8658',
              fillOpacity: 1,
              strokeColor: '#4d5f3d',
              strokeWeight: 3,
              scale: 12,
            }}
          />

          {/* Nearby places markers */}
          {property.location?.nearbyPlaces?.map((place, index) => {
            const coords = property.location?.coordinates || INDORE_CENTER;
            // Generate nearby coordinates (offset from main property)
            const offset = (index + 1) * 0.003;
            const angle = (index * 72) * (Math.PI / 180); // Distribute around
            const nearbyLat = coords.lat + offset * Math.cos(angle);
            const nearbyLng = coords.lng + offset * Math.sin(angle);
            const color = placeTypeColors[place.type] || placeTypeColors.default;

            return (
              <MarkerF
                key={index}
                position={{ lat: nearbyLat, lng: nearbyLng }}
                icon={{
                  path: google.maps.SymbolPath.CIRCLE,
                  fillColor: color,
                  fillOpacity: 0.8,
                  strokeColor: '#ffffff',
                  strokeWeight: 2,
                  scale: 7,
                }}
                title={`${place.name} — ${place.distance}`}
              />
            );
          })}
        </GoogleMap>
      </div>

      {/* Get Directions button */}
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
