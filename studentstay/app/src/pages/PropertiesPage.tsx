import { useState, useMemo } from 'react';
import { properties, filterProperties, searchProperties, type Property } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { SearchFilters } from '../components/SearchFilters';
import { MapView } from '../components/MapView';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Grid3X3, Map as MapIcon, SlidersHorizontal, X } from 'lucide-react';
import { toast } from 'sonner';

interface PropertiesPageProps {
  onPropertyClick: (id: string) => void;
  searchQuery: string;
  onSearch: (query: string) => void;
}

export function PropertiesPage({ onPropertyClick, searchQuery, onSearch }: PropertiesPageProps) {
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  
  // Filter states
  const [selectedType, setSelectedType] = useState<Property['type'] | 'all'>('all');
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [selectedAmenities, setSelectedAmenities] = useState<string[]>([]);
  const [instantBookOnly, setInstantBookOnly] = useState(false);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'recommended' | 'price-low' | 'price-high' | 'rating'>('recommended');

  // Apply filters and search
  const filteredProperties = useMemo(() => {
    let result = properties;

    // Apply search query
    if (searchQuery.trim()) {
      result = searchProperties(searchQuery);
    }

    // Apply filters
    result = filterProperties({
      type: selectedType,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      amenities: selectedAmenities,
      instantBook: instantBookOnly,
      verified: verifiedOnly,
    });

    // Apply sorting
    switch (sortBy) {
      case 'price-low':
        result = [...result].sort((a, b) => a.price.min - b.price.min);
        break;
      case 'price-high':
        result = [...result].sort((a, b) => b.price.max - a.price.max);
        break;
      case 'rating':
        result = [...result].sort((a, b) => b.rating.overall - a.rating.overall);
        break;
      default:
        // Keep original order (featured first)
        result = [...result].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [searchQuery, selectedType, priceRange, selectedAmenities, instantBookOnly, verifiedOnly, sortBy]);

  const handleSearch = () => {
    onSearch(localSearchQuery);
    toast.success(`Found ${filteredProperties.length} properties`);
  };

  const clearFilters = () => {
    setSelectedType('all');
    setPriceRange([0, 1000]);
    setSelectedAmenities([]);
    setInstantBookOnly(false);
    setVerifiedOnly(false);
    setLocalSearchQuery('');
    onSearch('');
    toast.info('Filters cleared');
  };

  const activeFiltersCount = 
    (selectedType !== 'all' ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 1000 ? 1 : 0) +
    (selectedAmenities.length > 0 ? 1 : 0) +
    (instantBookOnly ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-wine-900 mb-4">
            Find Your Perfect <span className="text-gold-400">Student Home</span>
          </h1>
          <p className="text-wine-900/60 text-lg max-w-2xl">
            Browse our selection of verified student accommodations near top universities.
          </p>
        </div>

        {/* Search Bar */}
        <div className="flex gap-4 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-wine-900/40" />
            <Input
              type="text"
              placeholder="Search by location, university, or property type..."
              value={localSearchQuery}
              onChange={(e) => setLocalSearchQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="pl-12 h-14 bg-gold-500/5 border-gold-500/10 text-wine-900 placeholder:text-wine-900/40 focus:border-gold-500"
            />
          </div>
          <Button 
            onClick={handleSearch}
            className="h-14 px-8 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium"
          >
            <Search className="w-5 h-5 mr-2" />
            Search
          </Button>
          <Button
            variant="outline"
            onClick={() => setShowFilters(!showFilters)}
            className={`h-14 px-6 border-gold-500/20 text-wine-900 hover:bg-gold-500/10 relative ${showFilters ? 'bg-gold-500/10' : ''}`}
          >
            <SlidersHorizontal className="w-5 h-5 mr-2" />
            Filters
            {activeFiltersCount > 0 && (
              <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold-500 text-wine-100 text-xs font-bold rounded-full flex items-center justify-center">
                {activeFiltersCount}
              </span>
            )}
          </Button>
        </div>

        {/* Filters Panel */}
        {showFilters && (
          <SearchFilters
            selectedType={selectedType}
            onTypeChange={setSelectedType}
            priceRange={priceRange}
            onPriceRangeChange={setPriceRange}
            selectedAmenities={selectedAmenities}
            onAmenitiesChange={setSelectedAmenities}
            instantBookOnly={instantBookOnly}
            onInstantBookChange={setInstantBookOnly}
            verifiedOnly={verifiedOnly}
            onVerifiedChange={setVerifiedOnly}
            onClear={clearFilters}
          />
        )}

        {/* Results Header */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center gap-4">
            <span className="text-wine-900/60">
              {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'} found
            </span>
            {activeFiltersCount > 0 && (
              <button 
                onClick={clearFilters}
                className="text-gold-400 text-sm hover:underline flex items-center gap-1"
              >
                <X className="w-4 h-4" />
                Clear filters
              </button>
            )}
          </div>
          
          <div className="flex items-center gap-4">
            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
              className="bg-gold-500/5 border border-gold-500/10 text-wine-900 px-4 py-2 rounded-lg focus:outline-none focus:border-gold-500"
            >
              <option value="recommended" className="bg-white/80">Recommended</option>
              <option value="price-low" className="bg-white/80">Price: Low to High</option>
              <option value="price-high" className="bg-white/80">Price: High to Low</option>
              <option value="rating" className="bg-white/80">Highest Rated</option>
            </select>

            {/* View Toggle */}
            <div className="flex bg-gold-500/5 rounded-lg p-1">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded ${viewMode === 'grid' ? 'bg-gold-500 text-wine-100' : 'text-wine-900/60 hover:text-wine-900'}`}
              >
                <Grid3X3 className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('map')}
                className={`p-2 rounded ${viewMode === 'map' ? 'bg-gold-500 text-wine-100' : 'text-wine-900/60 hover:text-wine-900'}`}
              >
                <MapIcon className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Results */}
        {viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
                onClick={() => onPropertyClick(property.id)}
              />
            ))}
          </div>
        ) : (
          <div className="h-[600px] rounded-xl overflow-hidden">
            <MapView 
              properties={filteredProperties}
              onPropertyClick={onPropertyClick}
            />
          </div>
        )}

        {filteredProperties.length === 0 && (
          <div className="text-center py-20">
            <div className="w-20 h-20 bg-gold-500/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-wine-900/40" />
            </div>
            <h3 className="text-2xl text-wine-900 font-serif mb-2">No properties found</h3>
            <p className="text-wine-900/60 mb-6">Try adjusting your filters or search criteria</p>
            <Button onClick={clearFilters} variant="outline" className="border-gold-500 text-gold-400 hover:bg-gold-500/10">
              Clear all filters
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
