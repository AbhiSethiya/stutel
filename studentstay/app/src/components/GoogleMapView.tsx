import { useCallback, useState, useMemo, useEffect } from 'react';
import { GoogleMap, useJsApiLoader, MarkerF, InfoWindowF, MarkerClustererF, CircleF } from '@react-google-maps/api';
import { type Property } from '../data/properties';
import { Star, MapPin, IndianRupee } from 'lucide-react';

interface GoogleMapViewProps {
  properties: Property[];
  onPropertyClick: (id: string) => void;
  hoveredPropertyId?: string | null;
  searchCenter?: { lat: number, lng: number } | null;
  searchRadius?: number; // in meters
}

// Sleek dark map style matching the FRESH design system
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
  { featureType: 'transit', stylers: [{ visibility: 'simplified' }] },
];

const containerStyle = {
  width: '100%',
  height: '100%',
};

// Default center: Indore
const INDORE_CENTER = { lat: 22.7196, lng: 75.8577 };

export function GoogleMapView({ 
  properties, 
  onPropertyClick, 
  hoveredPropertyId,
  searchCenter,
  searchRadius = 1000
}: GoogleMapViewProps) {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const [authFailed, setAuthFailed] = useState<string | null>(null);

  useEffect(() => {
    // Google Maps triggers this global callback if the API Key is invalid or billing is not enabled
    (window as any).gm_authFailure = () => {
      console.warn("Google Maps authentication failed (Check console for Google's specific error code)");
      setAuthFailed("Google Authentication Failed");
    };
  }, []);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
  });

  const onLoad = useCallback((map: google.maps.Map) => {
    if (properties.length > 0) {
      const bounds = new google.maps.LatLngBounds();
      let hasValidPoints = false;
      
      properties.forEach((p) => {
        const lat = p.location?.coordinates?.lat;
        const lng = p.location?.coordinates?.lng;
        
        if (lat && lng) {
          // Strict filter: Only include points within ~100km of Indore
          // This prevents the map from shifting to Amrawati or other default centers
          const centerDist = Math.sqrt(Math.pow(lat - INDORE_CENTER.lat, 2) + Math.pow(lng - INDORE_CENTER.lng, 2));
          if (centerDist < 1.0) { // Approx 110km radius
            bounds.extend({ lat, lng });
            hasValidPoints = true;
          }
        }
      });

      if (hasValidPoints) {
        map.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 });
      } else {
        map.setCenter(INDORE_CENTER);
        map.setZoom(12);
      }
    }
  }, [properties]);

  const onUnmount = useCallback(() => {
    // cleanup
  }, []);

  const mapOptions: google.maps.MapOptions = useMemo(() => ({
    styles: mapStyles,
    disableDefaultUI: false,
    zoomControl: true,
    mapTypeControl: false,
    streetViewControl: false,
    fullscreenControl: true,
    clickableIcons: false,
    minZoom: 10,
    maxZoom: 18,
  }), []);

  // Fallback when no API key or Auth Failed (Billing Not Enabled)
  if (!apiKey || apiKey === 'YOUR_API_KEY_HERE' || authFailed) {
    return (
      <div className="w-full h-full rounded-xl bg-gradient-to-br from-gold-100/50 to-wine-100/30 border border-gold-500/10 flex flex-col items-center justify-center gap-4 p-8 overflow-y-auto">
        <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mt-4">
          <MapPin className="w-8 h-8 text-gold-500" />
        </div>
        <h3 className="text-lg font-serif text-wine-900 mt-2">
          {authFailed ? "Map Temporarily Unavailable" : "Google Maps API Key Required"}
        </h3>
        <p className="text-wine-900/60 text-sm text-center max-w-md">
          {authFailed 
            ? "The interactive map is currently disabled due to a Google authentication error. Please check your console (F12) for the specific error code." 
            : <><span className="block mb-2">Add your Google Maps API key to the <code className="text-gold-600 bg-gold-500/10 px-1.5 py-0.5 rounded">.env</code> file as <code className="text-gold-600 bg-gold-500/10 px-1.5 py-0.5 rounded">VITE_GOOGLE_MAPS_API_KEY</code> to enable the interactive map.</span></>}
        </p>
        
        {/* Show property markers as a scrollable list */}
        <div className="mt-4 w-full max-w-sm space-y-2 pb-8">
          {properties.slice(0, 5).map((p) => (
            <button
              key={p.id}
              onClick={() => onPropertyClick(p.id)}
              className="w-full flex items-center gap-3 p-3 bg-white/60 rounded-lg border border-gold-500/10 hover:bg-white/80 transition-colors text-left"
            >
              <MapPin className="w-4 h-4 text-gold-500 flex-shrink-0" />
              <div className="min-w-0">
                <p className="text-wine-900 text-sm font-medium truncate">{p.title}</p>
                <p className="text-wine-900/50 text-xs truncate">{p.location.address}</p>
              </div>
              <span className="text-gold-600 text-sm font-medium ml-auto flex-shrink-0">
                ₹{p.price.min.toLocaleString('en-IN')}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gold-100/30 rounded-xl">
        <p className="text-wine-900/60">Failed to load Google Maps. Please check your API key.</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gold-100/30 rounded-xl">
        <div className="flex flex-col items-center gap-3">
          <div className="w-8 h-8 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
          <p className="text-wine-900/60 text-sm">Loading map...</p>
        </div>
      </div>
    );
  }

  // Memoized markers list to prevent heavy re-renders on every hover state change
  const renderMarkers = (clusterer: any) => {
    return properties.map((property) => {
      const isHovered = hoveredPropertyId === property.id;
      const isSelected = selectedProperty?.id === property.id;
      const coords = property.location?.coordinates;
      if (!coords?.lat || !coords?.lng) return null;

      const priceText = `₹${(property.price.min / 1000).toFixed(0)}K`;

      return (
        <MarkerF
          key={property.id}
          position={{ lat: coords.lat, lng: coords.lng }}
          clusterer={clusterer}
          onClick={() => setSelectedProperty(property)}
          label={{
            text: priceText,
            color: isHovered || isSelected ? '#FFFFFF' : '#1c2216',
            fontSize: '11px',
            fontWeight: '700',
            fontFamily: 'Inter, sans-serif',
          }}
          icon={{
            path: 'M -22,0 L -22,0 C -22,-10 -14,-18 0,-18 L 0,-18 C 14,-18 22,-10 22,0 L 22,0 C 22,10 14,18 0,18 L 0,18 C -14,18 -22,10 -22,0 Z',
            fillColor: isHovered || isSelected ? '#B21E35' : '#FFFFFF',
            fillOpacity: 1,
            strokeColor: isHovered || isSelected ? '#FFFFFF' : '#B21E35',
            strokeWeight: 1.5,
            scale: 0.85,
            labelOrigin: new google.maps.Point(0, 0),
          }}
          zIndex={isHovered || isSelected ? 1000 : 1}
        />
      );
    });
  };

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-sm relative z-0">
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={INDORE_CENTER}
        zoom={12}
        onLoad={onLoad}
        onUnmount={onUnmount}
        options={mapOptions}
        onClick={() => setSelectedProperty(null)}
      >
        <MarkerClustererF
          options={{
            gridSize: 60,
            minimumClusterSize: 2,
            maxZoom: 15,
            styles: [
              {
                url: 'https://raw.githubusercontent.com/googlemaps/v3-utility-library/master/markerclustererplus/images/m1.png',
                height: 53,
                width: 53,
                textColor: '#1c2216',
                textSize: 11,
              }
            ]
          }}
        >
          {(clusterer) => (
            <>
              {renderMarkers(clusterer)}
            </>
          )}
        </MarkerClustererF>

        {/* Search Radius Visualization */}
        {searchCenter && (
          <CircleF
            center={searchCenter}
            radius={searchRadius}
            options={{
              fillColor: '#B21E35',
              fillOpacity: 0.1,
              strokeColor: '#F5D0EB',
              strokeOpacity: 0.8,
              strokeWeight: 2,
              clickable: false,
              editable: false,
              zIndex: 1,
            }}
          />
        )}

        {/* Info Window */}
        {selectedProperty && (
          <InfoWindowF
            position={{
              lat: selectedProperty.location?.coordinates?.lat || INDORE_CENTER.lat,
              lng: selectedProperty.location?.coordinates?.lng || INDORE_CENTER.lng,
            }}
            onCloseClick={() => setSelectedProperty(null)}
            options={{ pixelOffset: new google.maps.Size(0, -30), maxWidth: 280 }}
          >
            <div
              className="cursor-pointer -m-2 font-sans"
              onClick={(e) => {
                e.stopPropagation();
                onPropertyClick(selectedProperty.id);
              }}
            >
              <img
                src={selectedProperty.mainImage}
                alt={selectedProperty.title}
                className="w-full h-32 object-cover rounded-t-lg"
              />
              <div className="p-3">
                <h4 className="text-sm font-medium text-gray-900 line-clamp-1 mb-1">
                  {selectedProperty.title}
                </h4>
                <p className="text-xs text-gray-500 line-clamp-1 mb-2">
                  {selectedProperty.location.address}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-gray-900 flex items-center">
                    <IndianRupee className="w-3.5 h-3.5" />
                    {selectedProperty.price.min.toLocaleString('en-IN')}/mo
                  </span>
                  <div className="flex items-center gap-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-xs text-gray-600">
                      {selectedProperty.rating.overall}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </InfoWindowF>
        )}
      </GoogleMap>
    </div>
  );
}
