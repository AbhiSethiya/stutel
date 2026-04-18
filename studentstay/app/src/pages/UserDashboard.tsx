import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { MapPin, Search, Pencil, X, Phone, User as UserIcon, Check, Heart } from 'lucide-react';
import { toast } from 'sonner';
import { useSaved } from '../context/SavedContext';
import { properties as staticProperties, type Property } from '../data/properties';
import { PropertyCard } from '../components/PropertyCard';

interface Booking {
  id: number;
  propertyId: string;
  propertyTitle: string;
  propertyImage: string;
  moveInDate: string;
  duration: number;
  totalAmount: number;
  status: 'pending' | 'approved' | 'rejected' | 'completed';
  createdAt: string;
}

export function UserDashboard() {
  const navigate = useNavigate();
  const { user, token, updateProfile } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const { savedIds } = useSaved();
  const [allProperties, setAllProperties] = useState<Property[]>(staticProperties);
  const API_URL = import.meta.env.VITE_API_URL || '';

  useEffect(() => {
    if (user) {
      setEditName(user.name || '');
      setEditPhone(user.phone || '');
    }
  }, [user]);

  useEffect(() => {
    const fetchBookings = async () => {
      try {
        const res = await fetch(`${API_URL}/api/bookings`, {
          headers: {
            'Authorization': `Bearer ${token}`
          }
        });
        
        if (res.ok) {
          const data = await res.json();
          setBookings(data.bookings);
        }
      } catch (err) {
        console.error('Failed to fetch bookings', err);
      } finally {
        setIsLoading(false);
      }
    };

    const fetchProperties = async () => {
      if (!API_URL) return;
      try {
        const res = await fetch(`${API_URL}/api/properties`);
        if (res.ok) {
          const data = await res.json();
          setAllProperties(data.properties || staticProperties);
        }
      } catch (err) {
        console.error('Failed to fetch properties', err);
      }
    };

    if (token) {
      fetchBookings();
      fetchProperties();
    }
  }, [token]);

  const savedProperties = allProperties.filter(p => savedIds.includes(p.id));

  const handleSaveProfile = async () => {
    setIsSaving(true);
    const result = await updateProfile({
      name: editName.trim() || undefined,
      phone: editPhone.trim(),
    });
    setIsSaving(false);

    if (result.success) {
      toast.success('Profile updated successfully!');
      setShowEditProfile(false);
    } else {
      toast.error(result.error || 'Failed to update profile.');
    }
  };

  const getStatusBadge = (status: Booking['status']) => {
    switch(status) {
      case 'approved':
        return <Badge className="bg-green-500 text-wine-900 border-none">Approved</Badge>;
      case 'rejected':
        return <Badge variant="outline" className="text-red-500 border-red-500">Rejected</Badge>;
      case 'completed':
        return <Badge variant="secondary" className="bg-wine-100 text-wine-900">Completed</Badge>;
      case 'pending':
      default:
        return <Badge className="bg-gold-500 text-wine-100 border-none">Pending</Badge>;
    }
  };

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-28 pb-16 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header Profile Section */}
        <div className="bg-white/80 rounded-2xl p-6 sm:p-8 border border-gold-500/10 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row items-center gap-4 sm:gap-6 text-center md:text-left">
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 text-2xl sm:text-3xl font-serif flex-shrink-0 overflow-hidden">
              {user?.avatar ? (
                <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
              ) : (
                user?.name.charAt(0).toUpperCase()
              )}
            </div>
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl font-serif text-wine-900 mb-1">Welcome back, {user?.name.split(' ')[0]}!</h1>
              <p className="text-wine-900/60 text-sm sm:text-base truncate">{user?.email} • {user?.role === 'landlord' ? 'Landlord' : 'Student'} Account</p>
              {user?.phone && (
                <p className="text-wine-900/40 text-sm mt-0.5 flex items-center gap-1 justify-center md:justify-start">
                  <Phone className="w-3.5 h-3.5" />
                  {user.phone}
                </p>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowEditProfile(!showEditProfile)}
              className="border-gold-500/30 text-gold-500 hover:bg-gold-500/5 gap-1.5 flex-shrink-0"
            >
              {showEditProfile ? <X className="w-4 h-4" /> : <Pencil className="w-4 h-4" />}
              {showEditProfile ? 'Cancel' : 'Edit Profile'}
            </Button>
          </div>

          {/* Edit Profile Panel */}
          {showEditProfile && (
            <div className="mt-6 pt-6 border-t border-gold-500/10 animate-fade-up">
              <h3 className="text-lg font-serif text-wine-900 mb-4">Edit Profile</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
                {/* Name */}
                <div className="space-y-2">
                  <Label htmlFor="edit-name" className="text-wine-900/80 text-sm font-medium">Full Name</Label>
                  <div className="relative">
                    <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                    <Input
                      id="edit-name"
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      placeholder="Your name"
                      className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="space-y-2">
                  <Label htmlFor="edit-phone" className="text-wine-900/80 text-sm font-medium">Phone Number</Label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                    <Input
                      id="edit-phone"
                      type="tel"
                      value={editPhone}
                      onChange={(e) => setEditPhone(e.target.value)}
                      placeholder="+91 98765 43210"
                      className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                    />
                  </div>
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button
                  onClick={handleSaveProfile}
                  disabled={isSaving}
                  className="bg-gold-500 hover:bg-gold-600 text-wine-100 gap-2"
                >
                  {isSaving ? (
                    <>
                      <span className="w-4 h-4 border-2 border-wine-100/30 border-t-wine-100 rounded-full animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Check className="w-4 h-4" />
                      Save Changes
                    </>
                  )}
                </Button>
              </div>
            </div>
          )}
        </div>

        {/* Saved Properties Section */}
        <div id="saved-properties" className="mb-12 scroll-mt-28">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-serif text-wine-900 flex items-center gap-2">
              <Heart className="w-6 h-6 text-gold-500 fill-gold-500" />
              Your Saved Properties
            </h2>
            {savedProperties.length > 0 && (
              <span className="text-wine-900/40 text-sm">{savedProperties.length} properties saved</span>
            )}
          </div>

          {savedProperties.length === 0 ? (
            <div className="bg-white/40 rounded-2xl p-8 border border-gold-500/10 text-center flex flex-col items-center">
              <p className="text-wine-900/60 mb-4">You haven't saved any properties yet.</p>
              <Button 
                variant="outline"
                onClick={() => navigate('/properties')}
                className="border-gold-500/20 text-gold-500 hover:bg-gold-500/5"
              >
                Browse Properties
              </Button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedProperties.map(property => (
                <PropertyCard 
                  key={property.id} 
                  property={property} 
                  onClick={() => navigate(`/property/${property.id}`)}
                />
              ))}
            </div>
          )}
        </div>

        {/* Bookings Section */}
        <h2 className="text-2xl font-serif text-wine-900 mb-6">Your Bookings</h2>
        
        {isLoading ? (
          <div className="flex justify-center p-12">
            <span className="w-8 h-8 border-4 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="bg-white/50 rounded-2xl p-12 border border-gold-500/10 text-center flex flex-col items-center">
            <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mb-4">
              <Search className="w-8 h-8 text-gold-500" />
            </div>
            <h3 className="text-xl font-serif text-wine-900 mb-2">No bookings yet</h3>
            <p className="text-wine-900/60 mb-6 max-w-sm">
              You haven't made any property bookings yet. Explore our listings to find your perfect student home.
            </p>
            <Button 
              onClick={() => navigate('/properties')}
              className="bg-gold-500 hover:bg-gold-600 text-wine-100"
            >
              Explore Properties
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookings.map(booking => (
              <div key={booking.id} className="bg-white/80 rounded-2xl border border-gold-500/10 overflow-hidden group hover:shadow-lg transition-all duration-300">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={booking.propertyImage} 
                    alt={booking.propertyTitle} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 shadow-sm">
                    {getStatusBadge(booking.status)}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-medium text-wine-900 mb-1 truncate">{booking.propertyTitle}</h3>
                  <div className="flex items-center text-sm text-wine-900/60 mb-4">
                    <MapPin className="w-4 h-4 mr-1" />
                    <span>Property ID: {booking.propertyId}</span>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-wine-900/60">Move-in Date</span>
                      <span className="text-wine-900 font-medium">{new Date(booking.moveInDate).toLocaleDateString()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-wine-900/60">Duration</span>
                      <span className="text-wine-900 font-medium">{booking.duration} months</span>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-gold-500/10 flex justify-between items-center">
                    <span className="text-wine-900/60 text-sm">Total Value</span>
                    <span className="text-xl font-serif text-wine-900">₹{booking.totalAmount.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
