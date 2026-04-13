import { useNavigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { MapPin, Search } from 'lucide-react';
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



export function UserDashboard({ }: UserDashboardProps) {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const API_URL = import.meta.env.VITE_API_URL || '';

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

    if (token) {
      fetchBookings();
    }
  }, [token]);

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
        <div className="bg-white/80 rounded-2xl p-6 sm:p-8 border border-gold-500/10 mb-8 flex flex-col md:flex-row items-center gap-4 sm:gap-6 shadow-sm text-center md:text-left">
          <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 text-2xl sm:text-3xl font-serif flex-shrink-0">
            {user?.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl sm:text-3xl font-serif text-wine-900 mb-1">Welcome back, {user?.name.split(' ')[0]}!</h1>
            <p className="text-wine-900/60 text-sm sm:text-base truncate">{user?.email} • Student Account</p>
          </div>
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
