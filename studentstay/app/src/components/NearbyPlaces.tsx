import { MapPin, GraduationCap, ShoppingBag, Utensils, Dumbbell, Bus, Film, HeartPulse, TreePine, Briefcase, Landmark, Clock, Navigation, ChevronRight } from 'lucide-react';

interface NearbyPlace {
  name: string;
  distance: string;
  type: string;
}

interface NearbyPlacesProps {
  places: NearbyPlace[];
}

const typeIcons: Record<string, React.ElementType> = {
  academic: GraduationCap,
  shopping: ShoppingBag,
  dining: Utensils,
  fitness: Dumbbell,
  transport: Bus,
  entertainment: Film,
  health: HeartPulse,
  recreation: TreePine,
  business: Briefcase,
  culture: Landmark,
  services: MapPin,
};

const typeColors: Record<string, { bg: string; text: string; accent: string }> = {
  academic: { bg: 'bg-blue-50', text: 'text-blue-600', accent: 'bg-blue-500' },
  shopping: { bg: 'bg-purple-50', text: 'text-purple-600', accent: 'bg-purple-500' },
  dining: { bg: 'bg-orange-50', text: 'text-orange-600', accent: 'bg-orange-500' },
  fitness: { bg: 'bg-green-50', text: 'text-green-600', accent: 'bg-green-500' },
  transport: { bg: 'bg-yellow-50', text: 'text-yellow-700', accent: 'bg-yellow-500' },
  entertainment: { bg: 'bg-pink-50', text: 'text-pink-600', accent: 'bg-pink-500' },
  health: { bg: 'bg-red-50', text: 'text-red-600', accent: 'bg-red-500' },
  recreation: { bg: 'bg-teal-50', text: 'text-teal-600', accent: 'bg-teal-500' },
  business: { bg: 'bg-gray-50', text: 'text-gray-600', accent: 'bg-gray-500' },
  culture: { bg: 'bg-indigo-50', text: 'text-indigo-600', accent: 'bg-indigo-500' },
  services: { bg: 'bg-cyan-50', text: 'text-cyan-600', accent: 'bg-cyan-500' },
};

// Estimate walk time from distance string
function estimateWalkTime(distance: string): string {
  const match = distance.match(/([\d.]+)\s*(km|m)/i);
  if (!match) return '';
  const value = parseFloat(match[1]);
  const unit = match[2].toLowerCase();
  const meters = unit === 'km' ? value * 1000 : value;
  const walkMins = Math.round(meters / 80); // ~80m/min walk
  if (walkMins < 1) return '< 1 min walk';
  if (walkMins <= 60) return `${walkMins} min walk`;
  return `${Math.round(walkMins / 60)} hr walk`;
}

// Group places by type
function groupByType(places: NearbyPlace[]) {
  return places.reduce((acc, place) => {
    const key = place.type || 'services';
    if (!acc[key]) acc[key] = [];
    acc[key].push(place);
    return acc;
  }, {} as Record<string, NearbyPlace[]>);
}

const typeLabels: Record<string, string> = {
  academic: 'Academic',
  shopping: 'Shopping',
  dining: 'Dining',
  fitness: 'Fitness',
  transport: 'Transport',
  entertainment: 'Entertainment',
  health: 'Health',
  recreation: 'Recreation',
  business: 'Business',
  culture: 'Culture',
  services: 'Services',
};

export function NearbyPlaces({ places }: NearbyPlacesProps) {
  if (!places || places.length === 0) {
    return (
      <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
        <h2 className="text-xl font-serif text-wine-900 mb-4">What's nearby</h2>
        <p className="text-wine-900/40 text-sm italic">No nearby places data available for this property.</p>
      </div>
    );
  }

  const grouped = groupByType(places);

  return (
    <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-gold-500/10 rounded-xl flex items-center justify-center">
          <Navigation className="w-5 h-5 text-gold-500" />
        </div>
        <div>
          <h2 className="text-xl font-serif text-wine-900">What's nearby</h2>
          <p className="text-wine-900/50 text-xs">{places.length} places within reach</p>
        </div>
      </div>

      <div className="space-y-6">
        {Object.entries(grouped).map(([type, groupPlaces]) => {
          const Icon = typeIcons[type] || MapPin;
          const colors = typeColors[type] || { bg: 'bg-gold-50', text: 'text-gold-600', accent: 'bg-gold-500' };
          const label = typeLabels[type] || type;

          return (
            <div key={type}>
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-6 h-6 rounded-md flex items-center justify-center ${colors.bg}`}>
                  <Icon className={`w-3.5 h-3.5 ${colors.text}`} />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-wine-900/50">{label}</h3>
              </div>

              {/* Places in this category */}
              <div className="space-y-2">
                {groupPlaces.map((place, idx) => {
                  const walkTime = estimateWalkTime(place.distance);
                  return (
                    <div
                      key={idx}
                      className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-gold-500/5 transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-1.5 h-1.5 rounded-full ${colors.accent}`} />
                        <span className="text-wine-900/80 text-sm font-medium">{place.name}</span>
                      </div>
                      <div className="flex items-center gap-3 text-right">
                        <div>
                          <p className="text-gold-600 font-bold text-sm">{place.distance}</p>
                          {walkTime && (
                            <p className="text-wine-900/30 text-[10px] flex items-center justify-end gap-0.5">
                              <Clock className="w-2.5 h-2.5" />
                              {walkTime}
                            </p>
                          )}
                        </div>
                        <ChevronRight className="w-4 h-4 text-wine-900/10 group-hover:text-gold-400 transition-colors" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
