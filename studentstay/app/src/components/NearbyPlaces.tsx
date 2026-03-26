import { MapPin, GraduationCap, ShoppingBag, Utensils, Dumbbell, Bus, Film, HeartPulse, TreePine, Briefcase, Landmark } from 'lucide-react';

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

const typeColors: Record<string, string> = {
  academic: 'bg-blue-500/20 text-blue-400',
  shopping: 'bg-purple-500/20 text-purple-400',
  dining: 'bg-orange-500/20 text-orange-400',
  fitness: 'bg-green-500/20 text-green-400',
  transport: 'bg-yellow-500/20 text-yellow-400',
  entertainment: 'bg-pink-500/20 text-pink-400',
  health: 'bg-red-500/20 text-red-400',
  recreation: 'bg-teal-500/20 text-teal-400',
  business: 'bg-gray-500/20 text-gray-400',
  culture: 'bg-indigo-500/20 text-indigo-400',
  services: 'bg-cyan-500/20 text-cyan-400',
};

export function NearbyPlaces({ places }: NearbyPlacesProps) {
  return (
    <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
      <h2 className="text-xl font-serif text-wine-900 mb-6">What's nearby</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {places.map((place, idx) => {
          const Icon = typeIcons[place.type] || MapPin;
          const colorClass = typeColors[place.type] || 'bg-gold-500/10 text-wine-900/60';
          
          return (
            <div 
              key={idx}
              className="flex items-center gap-4 p-4 bg-gold-500/5 rounded-lg hover:bg-gold-500/10 transition-colors"
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${colorClass}`}>
                <Icon className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h4 className="text-wine-900 font-medium">{place.name}</h4>
                <p className="text-wine-900/60 text-sm capitalize">{place.type}</p>
              </div>
              <div className="text-right">
                <span className="text-gold-400 font-medium">{place.distance}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
