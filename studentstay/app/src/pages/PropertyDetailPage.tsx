import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { properties as staticProperties, type Property } from '../data/properties';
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
  Settings
} from 'lucide-react';
import { toast } from 'sonner';
import { ReviewCard } from '../components/ReviewCard';
import { OwnerCard } from '../components/OwnerCard';
import { BookingModal } from '../components/BookingModal';
import { NearbyPlaces } from '../components/NearbyPlaces';
import { GoogleMapSingle } from '../components/GoogleMapSingle';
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
        {/* Image Gallery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-8">
          {/* Main Image */}
          <div className="aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden bg-gold-500/5">
            <img
              src={propertyImages[selectedImage] || fallbackImage}
              alt={property.title || 'Property'}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 gap-2">
            {propertyImages.slice(0, 4).map((image, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${selectedImage === idx ? 'border-gold-500' : 'border-transparent hover:border-white/30'
                  }`}
              >
                <img src={image || fallbackImage} alt={`${property.title || 'Property'} ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Header Info */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-gold-500 text-wine-100 capitalize">{property.type || 'Stay'}</Badge>
              {property.verified && (
                <Badge variant="outline" className="border-blue-500 text-blue-400">
                  <Check className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
              {property.availability?.instantBook && (
                <Badge variant="outline" className="border-green-500 text-green-400">
                  <Check className="w-3 h-3 mr-1" />
                  Instant Book
                </Badge>
              )}
            </div>

            <h1 className="text-3xl lg:text-4xl font-serif text-wine-900 mb-3">{property.title || 'Student Stay'}</h1>

            <div className="flex items-center gap-2 text-wine-900/60 mb-4">
              <MapPin className="w-5 h-5" />
              <span>{property.location?.address || 'Indore Region'}, {property.location?.city || 'Indore'}</span>
            </div>

            <div className="flex flex-wrap items-center gap-4 sm:gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-gold-500 text-gold-500" />
                <span className="text-wine-900 font-medium">{property.rating?.overall || 0}</span>
                <span className="text-wine-900/60">({property.rating?.totalReviews || 0} reviews)</span>
              </div>
              {property.location?.distanceToUniversity && (
                <div className="flex items-center gap-2 text-wine-900/60 text-sm">
                  <MapPin className="w-4 h-4 flex-shrink-0" />
                  <span className="line-clamp-1">{property.location.distanceToUniversity} from {property.location.nearUniversity}</span>
                </div>
              )}
            </div>
          </div>

          {/* Price Card */}
          <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10 w-full lg:w-80">
            <div className="mb-4">
              <span className="text-3xl font-serif text-wine-900">
                ₹{(property.price?.min || 0).toLocaleString('en-IN')}/{property.price?.period === 'month' ? 'mo' : (property.price?.period || 'mo')}
              </span>
              {property.price?.min !== property.price?.max && (
                <span className="text-wine-900/60"> - {formatPrice(property.price?.max || 0, property.price?.period || 'mo')}</span>
              )}
            </div>

            <div className="space-y-2 mb-6 text-sm">
              <div className="flex justify-between text-wine-900/60">
                <span>Deposit</span>
                <span className="text-wine-900">₹{(property.price?.deposit || 0).toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-wine-900/60">
                <span>Utilities</span>
                <span className="text-wine-900 capitalize">{property.price?.utilities || 'Included'}</span>
              </div>
              <div className="flex justify-between text-wine-900/60">
                <span>Min Stay</span>
                <span className="text-wine-900">{property.availability?.minimumStay || '1 month'}</span>
              </div>
            </div>

            <Button
              onClick={handleBook}
              className="w-full bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium h-12"
            >
              <Calendar className="w-5 h-5 mr-2" />
              Book Now
            </Button>

            <p className="text-center text-wine-900/40 text-xs mt-3">
              You won't be charged yet
            </p>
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
              <p className="text-wine-900/70 leading-relaxed">{property.description}</p>
            </div>

            {/* Quick Info */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Bed className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.rooms?.length || 0}</p>
                <p className="text-wine-900/60 text-sm">Room Types</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Users className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.rooms && property.rooms.length > 0 ? Math.max(...property.rooms.map(r => r.maxOccupancy || 1)) : 1}</p>
                <p className="text-wine-900/60 text-sm">Max Guests</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Calendar className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.availability?.minimumStay || '1 month'}</p>
                <p className="text-wine-900/60 text-sm">Min Stay</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Clock className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.owner?.responseTime || 'N/A'}</p>
                <p className="text-wine-900/60 text-sm">Response</p>
              </div>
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

          {/* Amenities Tab */}
          <TabsContent value="amenities">
            <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
              <h2 className="text-xl font-serif text-wine-900 mb-6">What this place offers</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {Object.entries(amenitiesByCategory).map(([category, amenities]) => (
                  <div key={category}>
                    <h3 className="text-wine-900 font-medium mb-4 capitalize">{category}</h3>
                    <div className="space-y-3">
                      {amenities.map((amenity, idx) => {
                        const Icon = iconMap[amenity.name] || Check;
                        return (
                          <div key={idx} className="flex items-center gap-3">
                            <Icon className="w-5 h-5 text-wine-900/60" />
                            <span className="text-wine-900/80">{amenity.name}</span>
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
                <GoogleMapSingle property={property} />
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
