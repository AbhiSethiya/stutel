import { amenitiesList, type Property } from '../data/properties';
import { Slider } from './ui/slider';
import { Checkbox } from './ui/checkbox';
import { Button } from './ui/button';
import { X, Home, Users, Building2, DoorOpen } from 'lucide-react';

interface SearchFiltersProps {
  selectedType: Property['type'] | 'all';
  onTypeChange: (type: Property['type'] | 'all') => void;
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  selectedAmenities: string[];
  onAmenitiesChange: (amenities: string[]) => void;
  instantBookOnly: boolean;
  onInstantBookChange: (value: boolean) => void;
  verifiedOnly: boolean;
  onVerifiedChange: (value: boolean) => void;
  searchRadius: number;
  onRadiusChange: (value: number) => void;
  showRadius: boolean;
  onClear: () => void;
}

const propertyTypes = [
  { value: 'all', label: 'All Types', icon: Home },
  { value: 'single', label: 'Single Room', icon: DoorOpen },
  { value: 'shared', label: 'Shared Room', icon: Users },
  { value: 'hostel', label: 'Hostel', icon: Building2 },
  { value: 'apartment', label: 'Apartment', icon: Home },
] as const;



export function SearchFilters({
  selectedType,
  onTypeChange,
  priceRange,
  onPriceRangeChange,
  selectedAmenities,
  onAmenitiesChange,
  instantBookOnly,
  onInstantBookChange,
  verifiedOnly,
  onVerifiedChange,
  searchRadius,
  onRadiusChange,
  showRadius,
  onClear,
}: SearchFiltersProps) {
  const toggleAmenity = (amenityName: string) => {
    if (selectedAmenities.includes(amenityName)) {
      onAmenitiesChange(selectedAmenities.filter(a => a !== amenityName));
    } else {
      onAmenitiesChange([...selectedAmenities, amenityName]);
    }
  };

  return (
    <div className="bg-white/80 rounded-xl p-6 mb-6 border border-gold-500/10">
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-wine-900 font-serif text-xl">Filters</h3>
        <Button variant="ghost" size="sm" onClick={onClear} className="text-wine-900/60 hover:text-wine-900">
          <X className="w-4 h-4 mr-1" />
          Clear All
        </Button>
      </div>

      {/* Property Type */}
      <div className="mb-8">
        <h4 className="text-wine-900/80 font-medium mb-4">Property Type</h4>
        <div className="flex flex-wrap gap-3">
          {propertyTypes.map(({ value, label, icon: Icon }) => (
            <button
              key={value}
              onClick={() => onTypeChange(value as Property['type'] | 'all')}
              className={`flex items-center gap-2 px-4 py-3 rounded-lg border transition-all ${
                selectedType === value
                  ? 'bg-gold-500 border-gold-500 text-black'
                  : 'bg-gold-500/5 border-gold-500/10 text-wine-900/70 hover:bg-gold-500/10 hover:border-gold-500/20'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-8">
        <h4 className="text-wine-900/80 font-medium mb-4">Price Range (Monthly)</h4>
        <div className="px-2">
          <Slider
            value={priceRange}
            onValueChange={(value) => onPriceRangeChange(value as [number, number])}
            max={50000}
            step={1000}
            className="mb-4"
          />
          <div className="flex justify-between text-wine-900/60 text-sm">
            <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
            <span>₹{priceRange[1].toLocaleString('en-IN')}+</span>
          </div>
        </div>
      </div>

      {/* Quick Filters */}
      <div className="mb-8">
        <h4 className="text-wine-900/80 font-medium mb-4">Quick Filters</h4>
        <div className="flex flex-wrap gap-4">
          <label className="flex items-center gap-3 cursor-pointer">
            <Checkbox
              checked={instantBookOnly}
              onCheckedChange={(checked) => onInstantBookChange(checked as boolean)}
              className="border-white/30 data-[state=checked]:bg-gold-500 data-[state=checked]:border-gold-500"
            />
            <span className="text-wine-900/70 text-sm">Instant Book Only</span>
          </label>
        </div>
      </div>

      {/* Search Radius */}
      {showRadius && (
        <div className="mb-8 p-4 bg-gold-500/5 rounded-xl border border-gold-500/10">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-wine-900/80 font-medium">Search Radius</h4>
            <span className="text-gold-600 font-bold text-sm bg-white px-2 py-0.5 rounded-full border border-gold-500/20">
              {(searchRadius / 1000).toFixed(1)} km
            </span>
          </div>
          <div className="px-2">
            <Slider
              value={[searchRadius]}
              onValueChange={(value) => onRadiusChange(value[0])}
              min={500}
              max={10000}
              step={500}
              className="mb-3"
            />
            <p className="text-[11px] text-wine-900/50 leading-relaxed italic">
              * Showing properties within this distance from your searched location. 
              Move the slider to expand or shrink the result area.
            </p>
          </div>
        </div>
      )}

      {/* Amenities */}
      <div>
        <h4 className="text-wine-900/80 font-medium mb-4">Amenities</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {amenitiesList.map((amenity) => (
            <label
              key={amenity.name}
              className="flex items-center gap-3 cursor-pointer p-2 rounded-lg hover:bg-gold-500/5 transition-colors"
            >
              <Checkbox
                checked={selectedAmenities.includes(amenity.name)}
                onCheckedChange={() => toggleAmenity(amenity.name)}
                className="border-white/30 data-[state=checked]:bg-gold-500 data-[state=checked]:border-gold-500"
              />
              <span className="text-wine-900/70 text-sm">{amenity.name}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}
