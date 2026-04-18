import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { properties as staticProperties, type Property } from '../data/properties';
import { SEO } from '../components/SEO';
import { generateAccommodationSchema } from '../lib/seo-utils';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import {
  ArrowLeft,
  MapPin,
  Star,
  Heart,
  Share2,
  Check,
  Shield,
  Calendar,
  Clock,
  Users,
  Bed,
  Maximize,
  Wind,
  Wifi,
  Droplets,
  Flame,
  ChefHat,
  Bath,
  Lock,
  Video,
  BookOpen,
  Shirt,
  Tv,
  Dumbbell,
  Waves,
  Bike,
  Car,
  ArrowUpDown,
  Square,
  Coffee,
  Refrigerator,
  Microwave,
  Heart as HeartIcon,
  Trash2,
  Edit3,
  AlertTriangle,
  Eye,
  Sparkles,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';
import { ReviewCard } from '../components/ReviewCard';
import { OwnerCard } from '../components/OwnerCard';
import { BookingModal } from '../components/BookingModal';
import { NearbyPlaces } from '../components/NearbyPlaces';
import { MapSingle } from '../components/MapSingle';
import { PropertyEditModal, type EditableProperty } from '../components/PropertyEditModal';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '../components/ui/alert-dialog';

const fallbackImage = 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=2000';



const iconMap: Record<string, React.ElementType> = {
  'WiFi': Wifi,
  'Air Conditioning': Wind,
  'Heating': Flame,
  'Hot Water': Droplets,
  'Washing Machine': Shirt,
  'Dryer': Shirt,
  'Kitchen': ChefHat,
  'Refrigerator': Refrigerator,
  'Microwave': Microwave,
  'Oven': Flame,
  'Dishwasher': Droplets,
  'Coffee Maker': Coffee,
  'Private Bathroom': Bath,
  'Shared Bathroom': Bath,
  'Hair Dryer': Wind,
  'Towels': Shirt,
  '24/7 Security': Shield,
  'CCTV': Video,
  'Secure Entry': Lock,
  'Fire Extinguisher': Flame,
  'First Aid Kit': HeartIcon,
  'Study Desk': BookOpen,
  'Wardrobe': Shirt,
  'TV': Tv,
  'Gym': Dumbbell,
  'Swimming Pool': Waves,
  'Common Room': Users,
  'Bike Storage': Bike,
  'Parking': Car,
  'Elevator': ArrowUpDown,
  'Balcony': Square,
};

export function PropertyDetailPage() {
  const { id: propertyId } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [property, setProperty] = useState<Property | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');
  const [isClaiming, setIsClaiming] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [isSavingProperty, setIsSavingProperty] = useState(false);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  
  const { user, token } = useAuth();
  const API_URL = import.meta.env.VITE_API_URL || '';

  const onBack = () => navigate('/properties');
  const onBook = () => navigate('/contact');

  const isAdmin = user?.role === 'admin';

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    const fetchProperty = async () => {
      try {
        const res = await fetch(`${API_URL}/api/properties/${propertyId}`);
        if (res.ok) {
          const data = await res.json();
          setProperty(data.property);
        } else {
          const found = staticProperties.find(p => p.id === propertyId) || null;
          setProperty(found);
        }
      } catch (err) {
        console.error('Failed to fetch property details:', err);
        const found = staticProperties.find(p => p.id === propertyId) || null;
        setProperty(found);
      } finally {
        setIsLoading(false);
      }
    };
    fetchProperty();
  }, [propertyId, API_URL]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#EFE9E1] pt-24 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen bg-[#EFE9E1] pt-24 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl text-wine-900 font-serif mb-4">Property Not Found</h2>
          <Button onClick={onBack} variant="outline" className="border-gold-500 text-gold-400">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Properties
          </Button>
        </div>
      </div>
    );
  }

  const handleSave = () => {
    setIsSaved(!isSaved);
    toast.success(isSaved ? 'Removed from saved properties' : 'Added to saved properties');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    toast.success('Link copied to clipboard');
  };

  const handleBook = () => {
    setShowBookingModal(true);
  };

  const handleClaimProperty = async () => {
    try {
      setIsClaiming(true);
      const res = await fetch(`${API_URL}/api/properties/${propertyId}/claim`, {
        method: 'POST',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message);
      } else {
        toast.error(data.error || 'Failed to submit claim.');
      }
    } catch (err) {
      toast.error('Network error occurred.');
    } finally {
      setIsClaiming(false);
    }
  };

  const handleSaveProperty = async (updatedProperty: EditableProperty) => {
    setIsSavingProperty(true);
    try {
      const res = await fetch(`${API_URL}/api/admin/properties/${propertyId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updatedProperty)
      });
      if (res.ok) {
        toast.success('Property updated successfully!');
        const data = await res.json();
        setProperty(data.property);
        setIsEditing(false);
      } else {
        const data = await res.json();
        toast.error(data.error || 'Failed to update property.');
      }
    } catch (err) {
      toast.error('Network error while saving.');
    } finally {
      setIsSavingProperty(false);
    }
  };

  const handleDeleteProperty = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/properties/${propertyId}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (res.ok) {
        toast.success('Property deleted successfully.');
        navigate('/properties');
      } else {
        const data = await res.json();
        toast.error(data.error || 'Failed to delete property.');
      }
    } catch (err) {
      toast.error('Network error during deletion.');
    }
  };

  const formatPrice = (price: number, period: string) => {
    return `₹${price.toLocaleString('en-IN')}/${period === 'month' ? 'mo' : period}`;
  };

  const propertyImages = property.images && property.images.length > 0 ? property.images : [property.mainImage || fallbackImage];
  const canClaim = user?.role === 'landlord' && (property.owner?.name === 'Stutel Automated' || property.owner?.id === 'admin');

  // Group amenities by category with safety checks
  const amenitiesByCategory = (property.amenities || []).reduce((acc, amenity) => {
    if (!amenity || !amenity.category) return acc;
    if (!acc[amenity.category]) acc[amenity.category] = [];
    acc[amenity.category].push(amenity);
    return acc;
  }, {} as Record<string, typeof property.amenities>);

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-20 pb-12">
      <SEO 
        title={`${property.title} in ${property.location?.address || 'Indore'}`}
        description={property.description?.substring(0, 160)}
        ogImage={property.mainImage || property.images?.[0]}
        keywords={`${property.title}, student accommodation ${property.location?.city || 'Indore'}, PG in ${property.location?.address || 'Indore'}, Stutel Indore`}
        structuredData={generateAccommodationSchema({
          name: property.title,
          description: property.description,
          image: property.mainImage || property.images?.[0] || '',
          url: `${window.location.origin}/property/${property.id}`,
          address: {
            streetAddress: property.location?.address || '',
            addressLocality: property.location?.city || 'Indore',
            addressRegion: property.location?.state || 'MP',
            postalCode: property.location?.zipCode || '',
            addressCountry: 'IN'
          },
          priceRange: `₹${property.price?.min} - ₹${property.price?.max}`,
          telephone: property.owner?.phone,
          ratingValue: property.rating?.overall || 4.5,
          reviewCount: property.rating?.totalReviews || 12
        })}
      />
      {/* Admin Quick Actions Bar */}
      {isAdmin && (
        <div className="bg-wine-900 text-gold-400 border-b border-gold-500/20 px-4 py-3 sticky top-[72px] z-50 shadow-lg">
          <div className="container-custom flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-gold-400/10 flex items-center justify-center">
                <Settings className="w-4 h-4 text-gold-400" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-gold-400/60 leading-none mb-1">Admin Mode</p>
                <h3 className="text-sm font-semibold text-white leading-none">Property Management</h3>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <Button 
                onClick={() => setIsEditing(true)}
                variant="outline" 
                className="bg-transparent border-gold-400/30 text-gold-400 hover:bg-gold-400 hover:text-wine-900 h-9"
              >
                <Edit3 className="w-4 h-4 mr-2" />
                Edit Listing
              </Button>
              <Button 
                onClick={() => setShowDeleteConfirm(true)}
                variant="destructive"
                className="bg-red-600 hover:bg-red-700 text-white border-none h-9"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Delete Listing
              </Button>
            </div>
          </div>
        </div>
      )}

      {canClaim && (
        <div className="bg-gold-500 text-wine-900 border-b border-gold-600 px-4 py-3 flex items-center justify-between sticky top-[72px] z-40 shadow-sm">
          <div className="flex items-center gap-3 container-custom">
            <Shield className="w-8 h-8 text-wine-900" />
            <div className="flex-1">
              <h3 className="font-semibold text-sm sm:text-base">Claim this Property</h3>
              <p className="text-xs sm:text-sm text-wine-900/80">Are you the owner? Claim this listing to manage details, pricing, and bookings directly.</p>
            </div>
            <Button 
              onClick={handleClaimProperty} 
              disabled={isClaiming}
              className="bg-wine-900 hover:bg-wine-800 text-white shadow-sm flex-shrink-0 font-medium"
            >
              {isClaiming ? 'Claiming...' : 'Claim Now'}
            </Button>
          </div>
        </div>
      )}
      {/* Navigation Bar */}
      <div className="sticky top-20 z-30 bg-[#EFE9E1]/95 backdrop-blur-sm border-b border-gold-500/10">
        <div className="container-custom py-4">
          <div className="flex items-center justify-between">
            <Button
              variant="ghost"
              onClick={onBack}
              className="text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/5"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to search
            </Button>

            <div className="flex items-center gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleShare}
                className="text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/5"
              >
                <Share2 className="w-5 h-5" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSave}
                className="text-wine-900/70 hover:text-wine-900 hover:bg-gold-500/5"
              >
                <Heart className={`w-5 h-5 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="container-custom py-8">
        {/* Cinematic Image Gallery */}
        <div className="grid grid-cols-4 grid-rows-2 gap-2 mb-8 h-[420px] lg:h-[520px] rounded-2xl overflow-hidden">
          {/* Main large image */}
          <div
            className="col-span-4 lg:col-span-2 row-span-2 relative cursor-pointer group"
            onClick={() => setSelectedImage(0)}
          >
            <img
              src={propertyImages[0] || fallbackImage}
              alt={property.title || 'Property'}
              className="w-full h-full object-cover group-hover:brightness-90 transition-all duration-300"
            />
          </div>

          {/* Thumbnail grid right side */}
          {propertyImages.slice(1, 5).map((image, idx) => (
            <div
              key={idx + 1}
              className="col-span-2 lg:col-span-1 relative cursor-pointer group"
              onClick={() => setSelectedImage(idx + 1)}
            >
              <img
                src={image || fallbackImage}
                alt={`${property.title || 'Property'} view ${idx + 2}`}
                className="w-full h-full object-cover group-hover:brightness-90 transition-all duration-300"
              />
              {selectedImage === idx + 1 && (
                <div className="absolute inset-0 ring-4 ring-inset ring-gold-500/80 pointer-events-none" />
              )}
              {idx === 3 && propertyImages.length > 5 && (
                <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                  <span className="text-white font-semibold text-sm">+{propertyImages.length - 5} more</span>
                </div>
              )}
            </div>
          ))}

          {/* Fill missing spots if fewer than 5 images */}
          {Array.from({ length: Math.max(0, 4 - (propertyImages.length - 1)) }).map((_, i) => (
            <div key={`empty-${i}`} className="col-span-2 lg:col-span-1 bg-gold-500/5 flex items-center justify-center">
              <MapPin className="w-8 h-8 text-gold-500/20" />
            </div>
          ))}
        </div>

        {/* Fullscreen image lightbox */}
        {selectedImage > 0 && (
          <div
            className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedImage(0)}
          >
            <img
              src={propertyImages[selectedImage] || fallbackImage}
              alt="Full view"
              className="max-w-full max-h-full rounded-xl object-contain shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />
          </div>
        )}

        {/* Header Info */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge className="bg-gold-500 text-wine-100 capitalize px-3">{property.type || 'Stay'}</Badge>
              {property.verified && (
                <Badge variant="outline" className="border-blue-500 text-blue-500">
                  <Check className="w-3 h-3 mr-1" />Verified
                </Badge>
              )}
              {property.availability?.instantBook && (
                <Badge variant="outline" className="border-green-500 text-green-500">
                  <Check className="w-3 h-3 mr-1" />Instant Book
                </Badge>
              )}
            </div>

            <h1 className="text-3xl lg:text-4xl xl:text-5xl font-serif text-wine-900 mb-4 leading-tight">{property.title || 'Student Stay'}</h1>

            <div className="flex items-center gap-2 text-wine-900/60 mb-5">
              <MapPin className="w-5 h-5 text-gold-500 shrink-0" />
              <span>{property.location?.address || 'Indore Region'}, {property.location?.city || 'Indore'}</span>
            </div>

            <div className="flex flex-wrap items-center gap-5 pb-5 border-b border-gold-500/10 mb-6">
              <div className="flex items-center gap-1.5">
                <Star className="w-5 h-5 fill-gold-500 text-gold-500" />
                <span className="text-wine-900 font-bold">{property.rating?.overall || 0}</span>
                <span className="text-wine-900/50 text-sm">({property.rating?.totalReviews || 0} reviews)</span>
              </div>
              {property.location?.distanceToUniversity && (
                <div className="flex items-center gap-1.5 text-wine-900/60 text-sm">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                  <span>{property.location.distanceToUniversity} from {property.location.nearUniversity}</span>
                </div>
              )}
            </div>

            {/* Quick Highlights */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Bed, label: 'Room Types', value: (property.rooms?.length || 0).toString() },
                { icon: Users, label: 'Max Guests', value: (property.rooms && property.rooms.length > 0 ? Math.max(...property.rooms.map((r: any) => r.maxOccupancy || 1)) : 1).toString() },
                { icon: Calendar, label: 'Min Stay', value: property.availability?.minimumStay || '1 month' },
                { icon: Clock, label: 'Response', value: property.owner?.responseTime || 'N/A' },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex flex-col items-center bg-gold-500/5 rounded-xl p-4 border border-gold-500/10 text-center">
                  <Icon className="w-5 h-5 text-gold-400 mb-2" />
                  <p className="text-wine-900 font-semibold text-sm">{value}</p>
                  <p className="text-wine-900/50 text-xs">{label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Premium Sticky Price Card */}
          <div className="w-full lg:w-[340px] xl:w-[380px] flex-shrink-0 lg:sticky lg:top-28">
            <div className="bg-white rounded-2xl shadow-xl shadow-gold-500/10 border border-gold-500/15 overflow-hidden">
              <div className="bg-gradient-to-br from-wine-900 to-wine-800 p-6 text-white">
                <p className="text-gold-400/70 text-xs uppercase tracking-widest mb-1">Starting from</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-serif text-white">₹{(property.price?.min || 0).toLocaleString('en-IN')}</span>
                  <span className="text-gold-400/70 text-sm">/{property.price?.period === 'month' ? 'mo' : (property.price?.period || 'mo')}</span>
                </div>
                {property.price?.min !== property.price?.max && (
                  <p className="text-gold-400/60 text-sm mt-1">Up to ₹{(property.price?.max || 0).toLocaleString('en-IN')}/mo</p>
                )}
              </div>
              <div className="p-6 space-y-4">
                <div className="space-y-0 divide-y divide-gold-500/8">
                  {[
                    { label: 'Deposit', value: `₹${(property.price?.deposit || 0).toLocaleString('en-IN')}` },
                    { label: 'Utilities', value: property.price?.utilities || 'Included' },
                    { label: 'Min. Stay', value: property.availability?.minimumStay || '1 month' },
                  ].map(item => (
                    <div key={item.label} className="flex justify-between text-sm py-3">
                      <span className="text-wine-900/60">{item.label}</span>
                      <span className="text-wine-900 font-semibold capitalize">{item.value}</span>
                    </div>
                  ))}
                </div>
                <Button
                  onClick={handleBook}
                  className="w-full bg-gold-500 hover:bg-gold-600 text-wine-100 font-semibold h-12 text-base shadow-lg shadow-gold-500/20"
                >
                  <Calendar className="w-5 h-5 mr-2" />
                  Book Now
                </Button>
                <p className="text-center text-wine-900/30 text-xs">You won't be charged yet</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <div className="scrollable-x -mx-1.5 px-1.5 mb-6">
            <TabsList className="bg-white/80 border border-gold-500/10 p-1 w-max min-w-full sm:w-auto">
              <TabsTrigger value="overview" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Overview</TabsTrigger>
              <TabsTrigger value="amenities" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Amenities</TabsTrigger>
              <TabsTrigger value="rooms" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Rooms</TabsTrigger>
              <TabsTrigger value="reviews" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Reviews</TabsTrigger>
              <TabsTrigger value="location" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Location</TabsTrigger>
            </TabsList>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview" className="space-y-8">
            {/* Description */}
            <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
              <h2 className="text-xl font-serif text-wine-900 mb-4">About this property</h2>
              <p className="text-wine-900/70 leading-relaxed whitespace-pre-line">{property.description}</p>
            </div>

            {/* Features */}
            <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
              <h2 className="text-xl font-serif text-wine-900 mb-4">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {(property.features || []).map((feature, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gold-500/10 rounded-lg flex items-center justify-center">
                      <Check className="w-4 h-4 text-gold-400" />
                    </div>
                    <span className="text-wine-900/80">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* House Rules */}
            <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
              <h2 className="text-xl font-serif text-wine-900 mb-4">House Rules</h2>
              <ul className="space-y-2">
                {(property.houseRules || []).map((rule, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-wine-900/70">
                    <div className="w-2 h-2 bg-gold-500 rounded-full" />
                    {rule}
                  </li>
                ))}
              </ul>
            </div>

            {/* Owner Info */}
            <OwnerCard owner={property.owner} />
          </TabsContent>

          <TabsContent value="amenities" className="mt-6">
            <div className="bg-white/80 rounded-2xl p-8 border border-gold-500/10 shadow-sm">
              <div className="flex items-center gap-3 mb-8 pb-4 border-b border-gold-500/5">
                <div className="w-10 h-10 bg-gold-500/10 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-gold-500" />
                </div>
                <div>
                  <h2 className="text-2xl font-serif text-wine-900">What this place offers</h2>
                  <p className="text-wine-900/40 text-sm">Everything you need for a comfortable stay</p>
                </div>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-10">
                {Object.entries(amenitiesByCategory).map(([category, amenities]) => (
                  <div key={category} className="space-y-5">
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-4 bg-gold-500 rounded-full" />
                      <h3 className="text-xs font-bold uppercase tracking-widest text-wine-900/40">{category}</h3>
                    </div>
                    <div className="space-y-4">
                      {amenities.map((amenity, idx) => {
                        const Icon = iconMap[amenity.name] || Check;
                        return (
                          <div key={idx} className="flex items-center gap-4 group">
                            <div className="w-10 h-10 bg-gold-500/5 rounded-lg flex items-center justify-center text-wine-900/40 group-hover:text-gold-500 group-hover:bg-gold-500/10 transition-all">
                              <Icon className="w-5 h-5" />
                            </div>
                            <span className="text-wine-900/70 group-hover:text-wine-900 transition-colors">{amenity.name}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Rooms Tab */}
          <TabsContent value="rooms">
            <div className="space-y-4">
              {(property.rooms || []).map((room) => (
                <div key={room.id}
                  className="bg-white/80 rounded-xl p-4 sm:p-6 border border-gold-500/10 flex flex-col md:flex-row gap-4 sm:gap-6"
                >
                  <img
                    src={(room.images && room.images[0]) || fallbackImage}
                    alt={room.name}
                    className="w-full md:w-48 h-40 sm:h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-wine-900 font-medium text-base sm:text-lg">{room.name}</h3>
                      {room.available ? (
                        <Badge className="bg-green-500 text-wine-900">Available</Badge>
                      ) : (
                        <Badge variant="outline" className="border-red-500 text-red-400">Booked</Badge>
                      )}
                    </div>
                    <p className="text-wine-900/60 text-sm mb-3">{room.description}</p>
                    <div className="flex flex-wrap gap-3 sm:gap-4 text-sm text-wine-900/60 mb-4">
                      <span className="flex items-center gap-1">
                        <Maximize className="w-4 h-4" />
                        {room.size}
                      </span>
                      <span className="flex items-center gap-1">
                        <Bed className="w-4 h-4" />
                        {room.bedType}
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        Max {room.maxOccupancy}
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-row md:flex-col justify-between items-center md:items-end gap-3">
                    <div className="text-left md:text-right">
                      <p className="text-xl sm:text-2xl font-serif text-wine-900">₹{(room.price || 0).toLocaleString('en-IN')}</p>
                      <p className="text-wine-900/60 text-sm">/{room.pricePeriod || 'mo'}</p>
                    </div>
                    <Button
                      disabled={!room.available}
                      onClick={handleBook}
                      className="bg-gold-500 hover:bg-gold-600 text-wine-100"
                    >
                      {room.available ? 'Book Room' : 'Unavailable'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Reviews Tab */}
          <TabsContent value="reviews">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Rating Summary */}
              <div className="lg:col-span-1">
                <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10 sticky top-32">
                  <div className="text-center mb-6">
                    <p className="text-5xl font-serif text-wine-900 mb-2">{property.rating?.overall || 0}</p>
                    <div className="flex justify-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-5 h-5 ${star <= Math.round(property.rating?.overall || 0) ? 'fill-gold-500 text-gold-500' : 'text-wine-900/20'}`}
                        />
                      ))}
                    </div>
                    <p className="text-wine-900/60">{property.rating?.totalReviews || 0} reviews</p>
                  </div>

                  <div className="space-y-3">
                    {[
                      { label: 'Cleanliness', value: property.rating?.cleanliness || 0 },
                      { label: 'Accuracy', value: property.rating?.accuracy || 0 },
                      { label: 'Communication', value: property.rating?.communication || 0 },
                      { label: 'Location', value: property.rating?.location || 0 },
                      { label: 'Value', value: property.rating?.value || 0 },
                    ].map((item) => (
                      <div key={item.label} className="flex items-center justify-between">
                        <span className="text-wine-900/60 text-sm">{item.label}</span>
                        <div className="flex items-center gap-2">
                          <div className="w-24 h-2 bg-gold-500/10 rounded-full overflow-hidden">
                            <div
                              className="h-full bg-gold-500 rounded-full"
                              style={{ width: `${(item.value / 5) * 100}%` }}
                            />
                          </div>
                          <span className="text-wine-900 text-sm w-8">{item.value}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Reviews List */}
              <div className="lg:col-span-2 space-y-4">
                {(property.reviews || []).map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Location Tab */}
          <TabsContent value="location">
            <div className="space-y-8">
              {/* Google Map */}
              <div className="bg-white/80 rounded-xl p-4 sm:p-6 border border-gold-500/10">
                <h2 className="text-xl font-serif text-wine-900 mb-4">Where you'll be</h2>
                <MapSingle property={property} />
                <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-wine-900/70">
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gold-500" />
                    <span>{property.location?.address || 'Near University'}</span>
                  </div>
                  <span className="text-wine-900/30">•</span>
                  <span>{property.location?.city || 'Indore'}, {property.location?.state || 'MP'} {property.location?.zipCode || ''}</span>
                </div>
              </div>

              {/* Nearby Places */}
              <NearbyPlaces places={property.location?.nearbyPlaces || []} />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Booking Modal */}
      {showBookingModal && (
        <BookingModal
          property={property}
          onClose={() => setShowBookingModal(false)}
          onBook={onBook}
        />
      )}

      {/* Admin Edit Modal */}
      {isEditing && (
        <PropertyEditModal
          property={property as any}
          onClose={() => setIsEditing(false)}
          onSave={handleSaveProperty}
          isSaving={isSavingProperty}
        />
      )}

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteConfirm} onOpenChange={setShowDeleteConfirm}>
        <AlertDialogContent className="bg-white rounded-2xl border-wine-900/10 max-w-md">
          <AlertDialogHeader>
            <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4 mx-auto md:mx-0">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <AlertDialogTitle className="text-xl font-serif text-wine-900 text-center md:text-left">Delete Property?</AlertDialogTitle>
            <AlertDialogDescription className="text-wine-900/60 text-center md:text-left">
              This action cannot be undone. This property listing and all associated data will be permanently removed from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6">
            <AlertDialogCancel className="rounded-xl border-gold-500/20 text-wine-900/60">Cancel</AlertDialogCancel>
            <AlertDialogAction 
              onClick={handleDeleteProperty}
              className="bg-red-600 hover:bg-red-700 text-white rounded-xl border-none"
            >
              Confirm Permanent Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
