import { useState, useMemo, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { filterProperties, searchProperties, getSearchSuggestions, properties as staticProperties, type Property } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';
import { SearchFilters } from '../components/SearchFilters';
import { GoogleMapView } from '../components/GoogleMapView';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Grid3X3, Map as MapIcon, SlidersHorizontal, X, Columns, Sparkles, MapPin } from 'lucide-react';
import { toast } from 'sonner';

interface PropertiesPageProps {
  onSearch: (query: string) => void;
}

export function PropertiesPage({ onSearch }: PropertiesPageProps) {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q') || '';
  
  // SEO logic
  const pageTitle = searchQuery ? `Search results for "${searchQuery}" | Stutel Indore` : 'Browse Student Properties & Hostels | Stutel Indore';
  const pageDescription = searchQuery ? `Viewing all student housing matching "${searchQuery}" in Indore.` : 'Browse 5000+ verified student rooms, hostels, and PGs across Indore. Filter by price, amenities, and proximity to your university.';

  const [viewMode, setViewMode] = useState<'grid' | 'map' | 'split'>('split');
  const [showFilters, setShowFilters] = useState(false);
  const [localSearchQuery, setLocalSearchQuery] = useState(searchQuery);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  useEffect(() => {
    if (localSearchQuery.trim().length >= 2) {
      const results = getSearchSuggestions(localSearchQuery);
      setSuggestions(results);
      setShowSuggestions(results.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [localSearchQuery]);
  // Sync local search query with URL search param
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);  const [properties, setProperties] = useState<Property[]>(staticProperties);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  const API_URL = import.meta.env.VITE_API_URL || '';

  useEffect(() => {
    // If no API URL is provided, stay with static properties and skip loading
    if (!API_URL) {
      console.log('Using static properties fallback (no VITE_API_URL)');
      return;
    }

    const fetchProperties = async () => {
      setIsLoading(true);
      try {
        const res = await fetch(`${API_URL}/api/properties`);
        if (res.ok) {
          const data = await res.json();
          // Use dynamic data as the primary source to ensure deletions sync correctly.
          const apiProperties = data.properties || [];
          setProperties(apiProperties);
        } else {
          console.warn('Backend returned error, falling back to static data');
          setProperties(staticProperties);
        }
      } catch (err) {
        console.error('Failed to fetch properties:', err);
        setProperties(staticProperties);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProperties();
  }, [API_URL]);
  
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
      result = searchProperties(searchQuery, properties);
    }

    // Apply filters
    result = filterProperties({
      type: selectedType,
      minPrice: priceRange[0],
      maxPrice: priceRange[1],
      amenities: selectedAmenities,
      instantBook: instantBookOnly,
      verified: verifiedOnly,
    }, result);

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
  }, [properties, searchQuery, selectedType, priceRange, selectedAmenities, instantBookOnly, verifiedOnly, sortBy]);

  const handleSearch = () => {
    setShowSuggestions(false);
    onSearch(localSearchQuery);
    toast.success(`Search updated`);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setLocalSearchQuery(suggestion);
    setShowSuggestions(false);
    onSearch(suggestion);
  };

  const clearFilters = () => {
    setSelectedType('all');
    setPriceRange([0, 50000]);
    setSelectedAmenities([]);
    setInstantBookOnly(false);
    setVerifiedOnly(false);
    setLocalSearchQuery('');
    onSearch('');
    toast.info('Filters cleared');
  };

  const activeFiltersCount = 
    (selectedType !== 'all' ? 1 : 0) +
    (priceRange[0] > 0 || priceRange[1] < 50000 ? 1 : 0) +
    (selectedAmenities.length > 0 ? 1 : 0) +
    (instantBookOnly ? 1 : 0) +
    (verifiedOnly ? 1 : 0);

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <Helmet>
        <title>{pageTitle}</title>
        <meta name="description" content={pageDescription} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:description" content={pageDescription} />
      </Helmet>
      <div className="container-custom">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-4xl md:text-5xl text-wine-900 mb-4">
            Find Your Perfect <span className="text-gold-400">Student Home</span>
          </h1>
        </div>

        {isLoading && (
          <div className="flex justify-center py-12">
            <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
          </div>
        )}

        {!isLoading && (
          <>
            {/* Search Bar */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-6">
              <div className="flex-1 relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-wine-900/40" />
                <Input
                  type="text"
                  placeholder="Search by location, university, or type..."
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
                  className="pl-12 h-12 sm:h-14 bg-gold-500/5 border-gold-500/10 text-wine-900 placeholder:text-wine-900/40 focus:border-gold-500"
                />
                
                {/* Autocomplete Suggestions */}
                {showSuggestions && (
                  <div className="absolute top-[calc(100%+8px)] left-0 right-0 bg-white border border-gold-500/20 rounded-xl shadow-2xl overflow-hidden z-[100] animate-in fade-in slide-in-from-top-1 duration-200">
                    <div className="p-2 border-b border-gold-500/5 bg-gold-500/5 flex items-center gap-2">
                      <Sparkles className="w-3.5 h-3.5 text-gold-500" />
                      <span className="text-[10px] uppercase tracking-widest text-wine-900/40 font-bold">Suggestions</span>
                    </div>
                    {suggestions.map((suggestion, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full px-5 py-3 text-left text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/10 transition-colors flex items-center gap-3 group border-b border-gold-500/5 last:border-none"
                      >
                        <MapPin className="w-4 h-4 text-gold-400 group-hover:text-gold-500 transition-colors" />
                        <span className="text-sm font-medium">{suggestion}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <Button 
                  onClick={handleSearch}
                  className="flex-1 sm:flex-none h-12 sm:h-14 px-6 sm:px-8 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium"
                >
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`h-12 sm:h-14 px-4 sm:px-6 border-gold-500/20 text-wine-900 hover:bg-gold-500/10 relative ${showFilters ? 'bg-gold-500/10' : ''}`}
                >
                  <SlidersHorizontal className="w-5 h-5 sm:mr-2" />
                  <span className="hidden sm:inline">Filters</span>
                  {activeFiltersCount > 0 && (
                    <span className="absolute -top-2 -right-2 w-6 h-6 bg-gold-500 text-wine-100 text-xs font-bold rounded-full flex items-center justify-center">
                      {activeFiltersCount}
                    </span>
                  )}
                </Button>
              </div>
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
              
              <div className="flex items-center gap-3 sm:gap-4">
                {/* Sort Dropdown */}
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  className="bg-gold-500/5 border border-gold-500/10 text-wine-900 px-3 sm:px-4 py-2 rounded-lg focus:outline-none focus:border-gold-500 text-sm sm:text-base max-w-[160px] sm:max-w-none"
                >
                  <option value="recommended" className="bg-white/80">Recommended</option>
                  <option value="price-low" className="bg-white/80">Price: Low to High</option>
                  <option value="price-high" className="bg-white/80">Price: High to Low</option>
                  <option value="rating" className="bg-white/80">Highest Rated</option>
                </select>

                {/* View Toggle */}
                <div className="flex bg-gold-500/5 rounded-lg p-1 flex-shrink-0">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded transition-colors ${viewMode === 'grid' ? 'bg-gold-500 text-wine-100' : 'text-wine-900/60 hover:text-wine-900'}`}
                    title="Grid view"
                  >
                    <Grid3X3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('split')}
                    className={`p-2 rounded transition-colors ${viewMode === 'split' ? 'bg-gold-500 text-wine-100' : 'text-wine-900/60 hover:text-wine-900'}`}
                    title="Split view"
                  >
                    <Columns className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded transition-colors ${viewMode === 'map' ? 'bg-gold-500 text-wine-100' : 'text-wine-900/60 hover:text-wine-900'}`}
                    title="Map view"
                  >
                    <MapIcon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {viewMode === 'grid' ? (
              /* Grid View */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProperties.map((property) => (
                  <PropertyCard
                    key={property.id}
                    property={property}
                    onClick={() => navigate(`/property/${property.id}`)}
                  />
                ))}
              </div>
            ) : viewMode === 'map' ? (
              /* Full Map View */
              <div className="h-[600px] rounded-xl overflow-hidden">
                <GoogleMapView 
                  properties={filteredProperties}
                  onPropertyClick={(id) => navigate(`/property/${id}`)}
                />
              </div>
            ) : (
              /* Split View — Map + Cards side by side */
              <div className="flex flex-col lg:flex-row gap-6" style={{ minHeight: '70vh' }}>
                {/* Property Cards — Scrollable */}
                <div className="w-full lg:w-[420px] xl:w-[460px] flex-shrink-0 order-2 lg:order-1">
                  <div className="lg:h-[calc(100vh-220px)] lg:overflow-y-auto lg:pr-2 space-y-4 scrollable-x" style={{ scrollbarWidth: 'thin' }}>
                    {filteredProperties.map((property) => (
                      <div
                        key={property.id}
                        onMouseEnter={() => setHoveredPropertyId(property.id)}
                        onMouseLeave={() => setHoveredPropertyId(null)}
                      >
                        <PropertyCard
                          property={property}
                          onClick={() => navigate(`/property/${property.id}`)}
                        />
                      </div>
                    ))}
                    {filteredProperties.length === 0 && (
                      <div className="text-center py-12">
                        <p className="text-wine-900/60">No properties match your filters</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Map — Sticky on desktop */}
                <div className="flex-1 order-1 lg:order-2 h-[300px] sm:h-[400px] lg:h-auto">
                  <div className="lg:sticky lg:top-24 rounded-xl overflow-hidden h-full lg:h-[calc(100vh-220px)]">
                    <GoogleMapView 
                      properties={filteredProperties}
                      onPropertyClick={(id) => navigate(`/property/${id}`)}
                      hoveredPropertyId={hoveredPropertyId}
                    />
                  </div>
                </div>
              </div>
            )}

            {filteredProperties.length === 0 && viewMode !== 'split' && (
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
          </>
        )}
      </div>
    </div>
  );
}
