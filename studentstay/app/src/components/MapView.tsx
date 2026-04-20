import { useEffect, memo } from 'react';
import { type Property } from '../data/properties';
import { MapContainer, TileLayer, Marker, Popup, useMap, Circle } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import 'leaflet/dist/leaflet.css';
import 'leaflet.markercluster/dist/MarkerCluster.css';
import 'leaflet.markercluster/dist/MarkerCluster.Default.css';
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

// Custom Marker Icon Creator
const createCustomIcon = (price: number, isHovered: boolean = false) => {
  const priceText = `₹${(price / 1000).toFixed(0)}K`;
  return L.divIcon({
    className: 'custom-stutel-marker',
    html: `
      <div class="marker-pill ${isHovered ? 'hovered' : ''}">
        <span class="marker-text">${priceText}</span>
      </div>
    `,
    iconSize: [50, 24],
    iconAnchor: [25, 12]
  });
};

// Custom Cluster Icon Creator
const createClusterIcon = (cluster: any) => {
  const count = cluster.getChildCount();
  let sizeClass = 'small';
  if (count >= 10) sizeClass = 'medium';
  if (count >= 50) sizeClass = 'large';

  return L.divIcon({
    html: `
      <div class="stutel-cluster-wrapper">
        <div class="stutel-cluster ${sizeClass}">
          <span>${count}</span>
          <div class="stutel-cluster-inner"></div>
        </div>
      </div>
    `,
    className: 'custom-stutel-cluster',
    iconSize: L.point(40, 40),
  });
};

// Component to handle dynamic map bounds updates
function MapUpdater({ properties, searchCenter }: { properties: Property[], searchCenter?: { lat: number, lng: number } | null }) {
  const map = useMap();
  useEffect(() => {
    if (properties.length > 0) {
      const points = properties.map(p => [
        p.location?.coordinates?.lat || 22.7196, 
        p.location?.coordinates?.lng || 75.8577
      ] as [number, number]);
      
      if (searchCenter) {
        points.push([searchCenter.lat, searchCenter.lng]);
      }

      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 15 });
    }
  }, [properties, map, searchCenter]);
  return null;
}

export const MapView = memo(function MapView({ 
  properties, 
  onPropertyClick, 
  hoveredPropertyId,
  searchCenter,
  searchRadius = 3000
}: MapViewProps) {
  // Default center to Indore
  const defaultCenter: [number, number] = [22.7196, 75.8577];

  return (
    <div className="w-full h-full rounded-xl overflow-hidden shadow-sm relative z-0 bg-[#f4f1ea]">
      <style>{`
        .custom-stutel-marker {
          background: none;
          border: none;
        }
        .marker-pill {
          background: white;
          border: 1.5px solid #722F37; /* Wine color */
          border-radius: 999px;
          padding: 2px 10px;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          transition: all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
          white-space: nowrap;
        }
        .marker-pill.hovered {
          background: #722F37;
          border-color: #D4AF37; /* Gold */
          transform: scale(1.15) translateY(-5px);
          box-shadow: 0 10px 25px rgba(114, 47, 55, 0.4);
          z-index: 1000;
        }
        .marker-text {
          font-family: 'Inter', 'Outfit', sans-serif;
          font-weight: 800;
          font-size: 13px;
          color: #722F37;
        }
        .marker-pill.hovered .marker-text {
          color: #D4AF37;
        }
        
        /* Cluster Styles */
        .stutel-cluster-wrapper {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
          height: 100%;
        }
        .stutel-cluster {
          width: 40px;
          height: 40px;
          background: #6E8658; /* Stutel Green */
          color: #000000; /* Black number */
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Inter', sans-serif;
          font-weight: 500; /* Medium weight, not bold */
          font-size: 15px;
          position: relative;
          box-shadow: 0 0 0 4px rgba(110, 134, 88, 0.2), 0 8px 15px rgba(0,0,0,0.1);
          border: 1px solid rgba(255, 255, 255, 0.3);
        }
        .stutel-cluster.medium { width: 44px; height: 44px; font-size: 16px; }
        .stutel-cluster.large { width: 50px; height: 50px; font-size: 18px; }
        
        .stutel-cluster-inner {
          position: absolute;
          inset: -6px;
          border: 1px dashed rgba(255, 255, 255, 0.5);
          border-radius: 50%;
          animation: cluster-rotate 10s linear infinite;
        }
        @keyframes cluster-rotate {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .leaflet-popup-content-wrapper { border-radius: 16px; padding: 0; overflow: hidden; box-shadow: 0 15px 45px rgba(0,0,0,0.15); }
        .leaflet-popup-content { margin: 0 !important; width: 280px !important; }
        .leaflet-popup-tip-container { display: none; }
      `}</style>
      <MapContainer 
        center={defaultCenter} 
        zoom={13} 
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%', minHeight: '400px' }}
        preferCanvas={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.osm.org/{z}/{x}/{y}.png"
        />
        <MapUpdater properties={properties} searchCenter={searchCenter} />
        
        {searchCenter && (
          <Circle
            center={[searchCenter.lat, searchCenter.lng]}
            radius={searchRadius}
            pathOptions={{
              fillColor: '#722F37',
              fillOpacity: 0.05,
              color: '#D4AF37',
              weight: 2,
              dashArray: '8, 12'
            }}
          />
        )}
        
        <MarkerClusterGroup
          chunkedLoading
          iconCreateFunction={createClusterIcon}
          maxClusterRadius={50}
          spiderfyOnMaxZoom={true}
          showCoverageOnHover={false}
        >
          {properties.map((property) => (
            <Marker 
              key={property.id} 
              position={[property.location?.coordinates?.lat || defaultCenter[0], property.location?.coordinates?.lng || defaultCenter[1]]}
              icon={createCustomIcon(property.price.min, hoveredPropertyId === property.id)}
              eventHandlers={{
                click: () => {},
              }}
            >
              <Popup className="p-0 border-none">
                <div 
                  className="cursor-pointer group"
                  onClick={(e) => {
                    e.stopPropagation();
                    onPropertyClick(property.id);
                  }}
                >
                  <div className="relative h-36 overflow-hidden">
                    <img 
                      src={property.mainImage} 
                      alt={property.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute top-2 left-2 px-2 py-1 bg-wine-900/90 text-[10px] text-white rounded font-bold uppercase tracking-wider backdrop-blur-sm">
                      {property.type}
                    </div>
                  </div>
                  <div className="p-4 bg-white">
                    <h4 className="text-wine-900 font-serif font-semibold text-base line-clamp-1 mb-1">{property.title}</h4>
                    <div className="flex items-center gap-1 text-wine-900/40 text-xs mb-3">
                      <Star className="w-3 h-3 fill-gold-500 text-gold-500" />
                      <span className="font-bold text-wine-900/80">{property.rating.overall}</span>
                      <span>•</span>
                      <span>{property.location.nearUniversity}</span>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-gold-500/10">
                      <div>
                        <span className="text-xs text-wine-900/40 uppercase font-bold tracking-tighter">Starts from</span>
                        <p className="text-lg font-serif text-wine-900 font-bold">₹{property.price.min.toLocaleString('en-IN')}<span className="text-xs font-normal">/mo</span></p>
                      </div>
                      <button className="px-3 py-1.5 bg-gold-500 text-wine-100 rounded text-xs font-bold hover:bg-gold-600 transition-colors">
                        Details
                      </button>
                    </div>
                  </div>
                </div>
              </Popup>
            </Marker>
          ))}
        </MarkerClusterGroup>
      </MapContainer>
    </div>
  );
});
