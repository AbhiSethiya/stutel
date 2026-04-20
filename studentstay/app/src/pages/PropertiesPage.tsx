import { useState, useMemo, useEffect, useRef, useCallback } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SEO } from '../components/SEO';
import { filterProperties, searchProperties, getSearchSuggestions, properties as staticProperties, type Property } from '../data/properties';
import { calculateDistance } from '../lib/utils';
import { PropertyCard } from '../components/PropertyCard';
import { SearchFilters } from '../components/SearchFilters';
import { MapView } from '../components/MapView';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, Grid3X3, Map as MapIcon, SlidersHorizontal, X, Columns, Sparkles, MapPin, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { useSaved } from '../context/SavedContext';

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
  const [activeSuggestionIndex, setActiveSuggestionIndex] = useState(-1);
  const [wasJustSelected, setWasJustSelected] = useState(false);
  const [visibleItems, setVisibleItems] = useState(20);



  useEffect(() => {
    if (wasJustSelected) {
      setWasJustSelected(false);
      setShowSuggestions(false);
      return;
    }

    if (localSearchQuery.trim().length >= 2) {
      const results = getSearchSuggestions(localSearchQuery);
      // Filter out suggestions that match exactly what the user has already searched or typed
      const filtered = results.filter(s => 
        s.toLowerCase() !== localSearchQuery.toLowerCase() && 
        s.toLowerCase() !== searchQuery.toLowerCase()
      );
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
      setActiveSuggestionIndex(-1);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  }, [localSearchQuery]);
  // Sync local search query with URL search param
  useEffect(() => {
    setLocalSearchQuery(searchQuery);
  }, [searchQuery]);

  const [properties, setProperties] = useState<Property[]>(staticProperties);
  const [isLoading, setIsLoading] = useState(false);
  const [hoveredPropertyId, setHoveredPropertyId] = useState<string | null>(null);
  // Manual debouncing for map hover to prevent stuttering
  const hoverTimeoutRef = useRef<any>(null);

  const handleHoverChange = useCallback((id: string | null) => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    
    // Tiny delay (20ms) is invisible but prevents "state-update storms"
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredPropertyId(id);
    }, 20);
  }, []);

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
  const [showOnlySaved, setShowOnlySaved] = useState(false);
  const { savedIds, isSaved } = useSaved();
  
  // New Distance/Radius State
  const [searchCenter, setSearchCenter] = useState<{ lat: number, lng: number } | null>(null);
  const [searchRadius, setSearchRadius] = useState(3000); // 3km default for better coverage
  const [searchCenterName, setSearchCenterName] = useState<string | null>(null);
  const [selectedUniversity, setSelectedUniversity] = useState<string>('');

  // Reset pagination when filter changes
  useEffect(() => {
    setVisibleItems(20);
  }, [searchQuery, selectedType, priceRange, selectedAmenities, instantBookOnly, verifiedOnly, sortBy, searchCenter, searchRadius, showOnlySaved]);


  // University lookup map (shared with SearchFilters) 
  const univLookup: Record<string, { lat: number, lng: number, name: string }> = {
    'medicaps': { lat: 22.6202, lng: 75.8036, name: 'Medi-Caps University' },
    'sgsits': { lat: 22.7230, lng: 75.8672, name: 'SGSITS' },
    'davv': { lat: 22.7533, lng: 75.8937, name: 'DAVV' },
    'renaissance': { lat: 22.6567, lng: 75.8234, name: 'Renaissance College' },
    'nmims': { lat: 22.6841, lng: 75.8012, name: 'NMIMS Indore' },
    'holkar': { lat: 22.7011, lng: 75.8710, name: 'Holkar Science College' },
    'prestige': { lat: 22.7523, lng: 75.8856, name: 'Prestige Institute' },
    'ips': { lat: 22.6547, lng: 75.8264, name: 'IPS Academy' },
    'sage': { lat: 22.6368, lng: 75.8519, name: 'SAGE University' },
    'symbiosis': { lat: 22.7530, lng: 75.7950, name: 'Symbiosis University (SUAS)' },
    'oriental': { lat: 22.8028, lng: 75.8589, name: 'Oriental University' },
    'acropolis': { lat: 22.7915, lng: 75.9328, name: 'Acropolis Institute' },
    'iist': { lat: 22.6303, lng: 75.7800, name: 'IIST Indore' }
  };

  const handleUniversityChange = (id: string) => {
    setSelectedUniversity(id);
    if (id && univLookup[id]) {
      setSearchCenter(univLookup[id]);
      setSearchCenterName(univLookup[id].name);
    } else {
      setSearchCenter(null);
      setSearchCenterName(null);
    }
  };

  // Geocoding effect: Sync searchCenter with searchQuery (when typing, not via selector)
  useEffect(() => {
    if (selectedUniversity) return; // University selector already set center
    const updateCenter = async () => {
      if (!searchQuery.trim()) {
        setSearchCenter(null);
        return;
      }

      const localUnivLookup: Record<string, { lat: number, lng: number, name: string }> = {
        'medicaps': { lat: 22.6202, lng: 75.8036, name: 'Medi-Caps University' },
        'sgsits': { lat: 22.7230, lng: 75.8672, name: 'SGSITS' },
        'davv': { lat: 22.7533, lng: 75.8937, name: 'DAVV' },
        'renaissance': { lat: 22.6567, lng: 75.8234, name: 'Renaissance College' },
        'nmims': { lat: 22.6841, lng: 75.8012, name: 'NMIMS Indore' },
        'holkar': { lat: 22.7011, lng: 75.8710, name: 'Holkar Science College' },
        'prestige': { lat: 22.7523, lng: 75.8856, name: 'Prestige Institute' },
        'ips': { lat: 22.6547, lng: 75.8264, name: 'IPS Academy' },
        'sage': { lat: 22.6368, lng: 75.8519, name: 'SAGE University' },
        'symbiosis': { lat: 22.7530, lng: 75.7950, name: 'Symbiosis University (SUAS)' },
        'oriental': { lat: 22.8028, lng: 75.8589, name: 'Oriental University' },
        'acropolis': { lat: 22.7915, lng: 75.9328, name: 'Acropolis Institute' },
        'iist': { lat: 22.6303, lng: 75.7800, name: 'IIST Indore' }
      };

      const queryLower = searchQuery.toLowerCase();
      const matchedKey = Object.keys(localUnivLookup).find(k => queryLower.includes(k));

      if (matchedKey) {
        setSearchCenter(localUnivLookup[matchedKey]);
        setSearchCenterName(localUnivLookup[matchedKey].name);
      }
    };

    updateCenter();
  }, [searchQuery, selectedUniversity]);


  // Apply filters and search
  const filteredProperties = useMemo(() => {
    let result = properties;

    // Filter by saved if requested
    if (showOnlySaved) {
      result = result.filter(p => savedIds.includes(p.id));
    }

    // Apply distance filter if center exists - This is now the PRIMARY search mechanism
    // when a specific location or university is found.
    if (searchCenter) {
      result = result.filter(p => {
        if (!p.location?.coordinates) return false;
        const dist = calculateDistance(
          searchCenter.lat, 
          searchCenter.lng, 
          p.location.coordinates.lat, 
          p.location.coordinates.lng
        );
        return dist <= (searchRadius / 1000);
      });
    } 
    // Otherwise fallback to text search only if NO coordinate center is found
    else if (searchQuery.trim()) {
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
  }, [properties, searchQuery, selectedType, priceRange, selectedAmenities, instantBookOnly, verifiedOnly, sortBy, searchCenter, searchRadius, showOnlySaved, savedIds]);

  const displayedProperties = useMemo(() => {
    return filteredProperties.slice(0, visibleItems);
  }, [filteredProperties, visibleItems]);

  const handleLoadMore = () => {
    setVisibleItems(prev => prev + 20);
  };

  const handleSearch = () => {
    setWasJustSelected(true);
    setShowSuggestions(false);
    onSearch(localSearchQuery);
    toast.success(`Search updated`);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      if (activeSuggestionIndex >= 0) {
        handleSuggestionClick(suggestions[activeSuggestionIndex]);
      } else {
        handleSearch();
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setShowSuggestions(true);
      setActiveSuggestionIndex(prev => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setShowSuggestions(true);
      setActiveSuggestionIndex(prev => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Escape') {
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    setWasJustSelected(true);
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
    setSearchCenter(null);
    setSearchRadius(3000);
    setLocalSearchQuery('');
    setSelectedUniversity('');
    setSearchCenterName(null);
    setShowOnlySaved(false);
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
      <SEO 
        title={pageTitle.replace(' | Stutel Indore', '')}
        description={pageDescription}
        keywords={`student rooms Indore, ${searchQuery || 'hostels Indore'}, budget PGs Indore, student accommodation near ${searchQuery || 'IIT Indore'}`}
      />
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
                  onKeyDown={handleKeyDown}
                  onFocus={() => localSearchQuery.length >= 2 && setShowSuggestions(true)}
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
                        onMouseEnter={() => setActiveSuggestionIndex(idx)}
                        className={`w-full px-5 py-3 text-left transition-colors flex items-center gap-3 group border-b border-gold-500/5 last:border-none ${
                          activeSuggestionIndex === idx 
                            ? 'bg-gold-500/15 text-wine-900' 
                            : 'text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/10'
                        }`}
                      >
                        <MapPin className={`w-4 h-4 transition-colors ${activeSuggestionIndex === idx ? 'text-gold-600' : 'text-gold-400'}`} />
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
                onVerifiedChange={setVerifiedOnly}
                verifiedOnly={verifiedOnly}
                searchRadius={searchRadius}
                onRadiusChange={setSearchRadius}
                showRadius={!!searchCenter}
                selectedUniversity={selectedUniversity}
                onUniversityChange={handleUniversityChange}
                onClear={clearFilters}
              />
            )}

            {/* Results Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
              <div className="flex flex-col gap-1">
                <p className="text-wine-900/60 font-medium">
                  <span className="text-wine-900 font-bold">{filteredProperties.length}</span> {filteredProperties.length === 1 ? 'property' : 'properties'} found
                </p>
                {searchCenter && searchCenterName && (
                  <div className="flex items-center gap-2 text-sm text-gold-600 font-semibold animate-in fade-in slide-in-from-left-2 transition-all">
                    <MapPin className="w-3.5 h-3.5" />
                    Searching within {(searchRadius/1000).toFixed(1)}km of "{searchCenterName}"
                  </div>
                )}
              </div>
              
              <div className="flex items-center gap-3 sm:gap-4">
                {savedIds.length > 0 && (
                  <button
                    onClick={() => setShowOnlySaved(!showOnlySaved)}
                    className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium transition-all ${
                      showOnlySaved 
                        ? 'bg-wine-900 text-white shadow-lg shadow-wine-900/20' 
                        : 'bg-gold-500/10 text-wine-900 hover:bg-gold-500/20'
                    }`}
                    title={showOnlySaved ? "Show all properties" : "Filter to show only your saved properties"}
                  >
                    <Heart className={`w-4 h-4 ${showOnlySaved ? 'fill-white' : ''}`} />
                    <span>{showOnlySaved ? 'Showing Saved' : `Favorites (${savedIds.length})`}</span>
                  </button>
                )}
                {activeFiltersCount > 0 && (
                  <button 
                    onClick={clearFilters}
                    className="text-gold-400 text-sm hover:underline flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    Clear filters
                  </button>
                )}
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
            {filteredProperties.length === 0 ? (
              <div className="bg-white/50 backdrop-blur-md rounded-2xl p-12 text-center border border-gold-500/10 flex flex-col items-center">
                <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mb-4">
                  <Search className="w-8 h-8 text-gold-500" />
                </div>
                <h3 className="text-2xl font-serif text-wine-900 mb-2">No results found</h3>
                <p className="text-wine-900/60 mb-6 max-w-md">
                  We couldn't find any properties matching your current filters. Try adjusting your search or clearing all filters.
                </p>
                <div className="flex gap-4">
                  <Button 
                    onClick={clearFilters}
                    className="bg-gold-500 hover:bg-gold-600 text-wine-100"
                  >
                    Clear All Filters
                  </Button>
                  {showOnlySaved && (
                    <Button 
                      variant="outline"
                      onClick={() => setShowOnlySaved(false)}
                      className="border-gold-500/20 text-wine-900"
                    >
                      Show All Properties
                    </Button>
                  )}
                </div>
              </div>
            ) : viewMode === 'grid' ? (
              /* Grid View */
              <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {displayedProperties.map((property) => (
                    <PropertyCard
                      key={property.id}
                      property={property}
                      onClick={() => navigate(`/property/${property.id}`)}
                      searchCenter={searchCenter}
                      searchCenterName={searchCenterName}
                    />
                  ))}
                </div>
                
                {visibleItems < filteredProperties.length && (
                  <div className="flex justify-center pt-4">
                    <Button 
                      onClick={handleLoadMore}
                      variant="outline"
                      className="px-8 border-gold-500 text-wine-900 hover:bg-gold-500/10"
                    >
                      <Sparkles className="w-4 h-4 mr-2 text-gold-500" />
                      Load More Results
                    </Button>
                  </div>
                )}
              </div>
            ) : viewMode === 'map' ? (
              /* Full Map View */
              <div className="h-[600px] rounded-xl overflow-hidden">
                <MapView 
                  properties={filteredProperties}
                  onPropertyClick={(id) => navigate(`/property/${id}`)}
                  searchCenter={searchCenter}
                  searchRadius={searchRadius}
                />
              </div>
            ) : (
              /* Split View — Map + Cards side by side */
              <div className="flex flex-col lg:flex-row gap-6" style={{ minHeight: '70vh' }}>
                {/* Property Cards — Scrollable */}
                <div className="w-full lg:w-[420px] xl:w-[460px] flex-shrink-0 order-2 lg:order-1">
                  <div className="lg:h-[calc(100vh-220px)] lg:overflow-y-auto lg:pr-2 space-y-4 scrollable-x" style={{ scrollbarWidth: 'thin' }}>
                    {displayedProperties.map((property) => (
                      <div
                        key={property.id}
                        onMouseEnter={() => handleHoverChange(property.id)}
                        onMouseLeave={() => handleHoverChange(null)}
                      >
                      <PropertyCard
                          property={property}
                          onClick={() => navigate(`/property/${property.id}`)}
                          searchCenter={searchCenter}
                          searchCenterName={searchCenterName}
                        />
                      </div>
                    ))}
                    
                    {visibleItems < filteredProperties.length && (
                      <div className="py-6 flex justify-center">
                        <Button 
                          onClick={handleLoadMore}
                          variant="ghost"
                          className="w-full text-gold-600 hover:bg-gold-500/10 font-bold"
                        >
                          Show More Listings...
                        </Button>
                      </div>
                    )}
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
                    <MapView 
                      properties={filteredProperties}
                      onPropertyClick={(id) => navigate(`/property/${id}`)}
                      hoveredPropertyId={hoveredPropertyId}
                      searchCenter={searchCenter}
                      searchRadius={searchRadius}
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
