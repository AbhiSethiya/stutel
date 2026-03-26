import { useState, useEffect } from 'react';
import { getPropertyById } from '../data/properties';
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
  Heart as HeartIcon
} from 'lucide-react';
import { toast } from 'sonner';
import { ReviewCard } from '../components/ReviewCard';
import { OwnerCard } from '../components/OwnerCard';
import { BookingModal } from '../components/BookingModal';
import { NearbyPlaces } from '../components/NearbyPlaces';

interface PropertyDetailPageProps {
  propertyId: string;
  onBack: () => void;
  onBook: () => void;
}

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

export function PropertyDetailPage({ propertyId, onBack, onBook }: PropertyDetailPageProps) {
  const property = getPropertyById(propertyId);
  const [isSaved, setIsSaved] = useState(false);
  const [selectedImage, setSelectedImage] = useState(0);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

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

  const formatPrice = (price: number, period: string) => {
    return `₹${price.toLocaleString('en-IN')}/${period === 'month' ? 'mo' : period}`;
  };

  // Group amenities by category
  const amenitiesByCategory = property.amenities.reduce((acc, amenity) => {
    if (!acc[amenity.category]) acc[amenity.category] = [];
    acc[amenity.category].push(amenity);
    return acc;
  }, {} as Record<string, typeof property.amenities>);

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-20 pb-12">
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
          <div className="aspect-[4/3] lg:aspect-auto rounded-xl overflow-hidden">
            <img
              src={property.images[selectedImage]}
              alt={property.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          {/* Thumbnail Grid */}
          <div className="grid grid-cols-2 gap-2">
            {property.images.slice(0, 4).map((image, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedImage(idx)}
                className={`aspect-square rounded-lg overflow-hidden border-2 transition-all ${
                  selectedImage === idx ? 'border-gold-500' : 'border-transparent hover:border-white/30'
                }`}
              >
                <img src={image} alt={`${property.title} ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Header Info */}
        <div className="flex flex-col lg:flex-row justify-between items-start gap-6 mb-8">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-3">
              <Badge className="bg-gold-500 text-wine-100 capitalize">{property.type}</Badge>
              {property.verified && (
                <Badge variant="outline" className="border-blue-500 text-blue-400">
                  <Check className="w-3 h-3 mr-1" />
                  Verified
                </Badge>
              )}
              {property.availability.instantBook && (
                <Badge variant="outline" className="border-green-500 text-green-400">
                  <Check className="w-3 h-3 mr-1" />
                  Instant Book
                </Badge>
              )}
            </div>
            
            <h1 className="text-3xl lg:text-4xl font-serif text-wine-900 mb-3">{property.title}</h1>
            
            <div className="flex items-center gap-2 text-wine-900/60 mb-4">
              <MapPin className="w-5 h-5" />
              <span>{property.location.address}, {property.location.city}</span>
            </div>
            
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 fill-gold-500 text-gold-500" />
                <span className="text-wine-900 font-medium">{property.rating.overall}</span>
                <span className="text-wine-900/60">({property.rating.totalReviews} reviews)</span>
              </div>
              <div className="flex items-center gap-2 text-wine-900/60">
                <MapPin className="w-4 h-4" />
                <span>{property.location.distanceToUniversity} from {property.location.nearUniversity}</span>
              </div>
            </div>
          </div>
          
          {/* Price Card */}
          <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10 w-full lg:w-80">
            <div className="mb-4">
              <span className="text-3xl font-serif text-wine-900">
                {formatPrice(property.price.min, property.price.period)}
              </span>
              {property.price.min !== property.price.max && (
                <span className="text-wine-900/60"> - {formatPrice(property.price.max, property.price.period)}</span>
              )}
            </div>
            
            <div className="space-y-2 mb-6 text-sm">
              <div className="flex justify-between text-wine-900/60">
                <span>Deposit</span>
                <span className="text-wine-900">₹{property.price.deposit.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-wine-900/60">
                <span>Utilities</span>
                <span className="text-wine-900 capitalize">{property.price.utilities}</span>
              </div>
              <div className="flex justify-between text-wine-900/60">
                <span>Min Stay</span>
                <span className="text-wine-900">{property.availability.minimumStay}</span>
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
          <TabsList className="bg-white/80 border border-gold-500/10 p-1 mb-6">
            <TabsTrigger value="overview" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100">Overview</TabsTrigger>
            <TabsTrigger value="amenities" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100">Amenities</TabsTrigger>
            <TabsTrigger value="rooms" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100">Rooms</TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100">Reviews</TabsTrigger>
            <TabsTrigger value="location" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100">Location</TabsTrigger>
          </TabsList>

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
                <p className="text-wine-900 font-medium">{property.rooms.length}</p>
                <p className="text-wine-900/60 text-sm">Room Types</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Users className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{Math.max(...property.rooms.map(r => r.maxOccupancy))}</p>
                <p className="text-wine-900/60 text-sm">Max Guests</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Calendar className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.availability.minimumStay}</p>
                <p className="text-wine-900/60 text-sm">Min Stay</p>
              </div>
              <div className="bg-white/80 rounded-xl p-4 border border-gold-500/10 text-center">
                <Clock className="w-6 h-6 text-gold-400 mx-auto mb-2" />
                <p className="text-wine-900 font-medium">{property.owner.responseTime}</p>
                <p className="text-wine-900/60 text-sm">Response</p>
              </div>
            </div>

            {/* Features */}
            <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
              <h2 className="text-xl font-serif text-wine-900 mb-4">Key Features</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {property.features.map((feature, idx) => (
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
                {property.houseRules.map((rule, idx) => (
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
              {property.rooms.map((room) => (
                <div 
                  key={room.id} 
                  className="bg-white/80 rounded-xl p-6 border border-gold-500/10 flex flex-col md:flex-row gap-6"
                >
                  <img 
                    src={room.images[0]} 
                    alt={room.name}
                    className="w-full md:w-48 h-32 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-wine-900 font-medium text-lg">{room.name}</h3>
                      {room.available ? (
                        <Badge className="bg-green-500 text-wine-900">Available</Badge>
                      ) : (
                        <Badge variant="outline" className="border-red-500 text-red-400">Booked</Badge>
                      )}
                    </div>
                    <p className="text-wine-900/60 text-sm mb-3">{room.description}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-wine-900/60 mb-4">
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
                  <div className="flex flex-col justify-between items-end">
                    <div className="text-right">
                      <p className="text-2xl font-serif text-wine-900">${room.price}</p>
                      <p className="text-wine-900/60 text-sm">/{room.pricePeriod}</p>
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
                    <p className="text-5xl font-serif text-wine-900 mb-2">{property.rating.overall}</p>
                    <div className="flex justify-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star 
                          key={star} 
                          className={`w-5 h-5 ${star <= Math.round(property.rating.overall) ? 'fill-gold-500 text-gold-500' : 'text-wine-900/20'}`}
                        />
                      ))}
                    </div>
                    <p className="text-wine-900/60">{property.rating.totalReviews} reviews</p>
                  </div>
                  
                  <div className="space-y-3">
                    {[
                      { label: 'Cleanliness', value: property.rating.cleanliness },
                      { label: 'Accuracy', value: property.rating.accuracy },
                      { label: 'Communication', value: property.rating.communication },
                      { label: 'Location', value: property.rating.location },
                      { label: 'Value', value: property.rating.value },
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
                {property.reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>
            </div>
          </TabsContent>

          {/* Location Tab */}
          <TabsContent value="location">
            <div className="space-y-8">
              {/* Map */}
              <div className="bg-white/80 rounded-xl p-6 border border-gold-500/10">
                <h2 className="text-xl font-serif text-wine-900 mb-4">Where you'll be</h2>
                <div className="aspect-video bg-[#EFE9E1] rounded-lg relative overflow-hidden">
                  {/* Simulated Map */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <MapPin className="w-16 h-16 text-gold-500 mx-auto mb-4" />
                      <p className="text-wine-900 font-medium">{property.location.address}</p>
                      <p className="text-wine-900/60">{property.location.city}, {property.location.state} {property.location.zipCode}</p>
                    </div>
                  </div>
                  {/* Grid overlay */}
                  <div 
                    className="absolute inset-0 opacity-10"
                    style={{
                      backgroundImage: `
                        linear-gradient(to right, white 1px, transparent 1px),
                        linear-gradient(to bottom, white 1px, transparent 1px)
                      `,
                      backgroundSize: '50px 50px'
                    }}
                  />
                </div>
              </div>

              {/* Nearby Places */}
              <NearbyPlaces places={property.location.nearbyPlaces} />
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
    </div>
  );
}
