import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AddPropertyForm } from '../components/AddPropertyForm';
import { Building2, Calendar, IndianRupee, MapPin, Search, Check, X } from 'lucide-react';
import { toast } from 'sonner';


export function LandlordDashboard({ }: LandlordDashboardProps) {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [properties, setProperties] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const API_URL = import.meta.env.VITE_API_URL || '';

  const fetchData = useCallback(async () => {
    try {
      const pRes = await fetch(`${API_URL}/api/properties/me`, { headers: { Authorization: `Bearer ${token}` } });
      const bRes = await fetch(`${API_URL}/api/bookings/manage`, { headers: { Authorization: `Bearer ${token}` } });

      if (pRes.ok) setProperties((await pRes.json()).properties);
      if (bRes.ok) setBookings((await bRes.json()).bookings);
    } catch (err) {
      console.error('Failed to load dashboard data', err);
    }
  }, [token]);

  useEffect(() => {
    if (token && user?.role === 'landlord') {
      fetchData();
    }
  }, [token, user, fetchData]);

  const updateBookingStatus = async (id: number, status: 'approved' | 'rejected') => {
    try {
      const res = await fetch(`${API_URL}/api/bookings/${id}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status })
      });

      if (res.ok) {
        toast.success(`Booking ${status}!`);
        fetchData();
      } else {
        toast.error('Failed to update booking');
      }
    } catch {
      toast.error('Network error');
    }
  };

  const getStatusBadge = (status: string) => {
    switch(status) {
      case 'approved': return <Badge className="bg-green-500 text-wine-900 border-none">Approved</Badge>;
      case 'rejected': return <Badge variant="outline" className="text-red-500 border-red-500">Rejected</Badge>;
      case 'completed': return <Badge variant="secondary" className="bg-wine-100 text-wine-900">Completed</Badge>;
      default: return <Badge className="bg-gold-500 text-wine-100 border-none">Pending</Badge>;
    }
  };

  if (user?.role !== 'landlord') {
    return (
      <div className="min-h-screen bg-[#EFE9E1] pt-28 pb-16 px-4 flex justify-center items-center">
        <div className="text-center">
          <h2 className="text-2xl font-serif text-wine-900 mb-4">Access Denied</h2>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  const pendingBookings = bookings.filter(b => b.status === 'pending');
  const activeBookings = bookings.filter(b => b.status === 'approved');

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-28 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl font-serif text-wine-900 mb-1">Landlord Dashboard</h1>
            <p className="text-wine-900/60 text-sm sm:text-base">Manage your properties and student bookings.</p>
          </div>
          <Button 
            onClick={() => {
              setIsAddingProperty(true);
              setActiveTab('properties');
            }}
            className="bg-gold-500 hover:bg-gold-600 text-wine-100 w-full sm:w-auto"
          >
            <Building2 className="w-4 h-4 mr-2" />
            Add Property
          </Button>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <div className="scrollable-x -mx-1 px-1 mb-8">
            <TabsList className="bg-white/50 border border-gold-500/10 p-1 w-max min-w-full sm:w-auto">
              <TabsTrigger value="overview" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Overview</TabsTrigger>
              <TabsTrigger value="properties" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">Properties ({properties.length})</TabsTrigger>
              <TabsTrigger value="bookings" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 text-xs sm:text-sm">
                Bookings {pendingBookings.length > 0 && <span className="ml-1.5 bg-red-500 text-white text-[10px] px-1.5 py-0.5 rounded-full">{pendingBookings.length}</span>}
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="overview">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-white/80 rounded-2xl p-6 border border-gold-500/10 shadow-sm">
                <div className="w-12 h-12 bg-gold-500/10 rounded-full flex items-center justify-center mb-4">
                  <Building2 className="w-6 h-6 text-gold-500" />
                </div>
                <h3 className="text-wine-900/60 text-sm mb-1">Total Properties</h3>
                <p className="text-3xl font-serif text-wine-900">{properties.length}</p>
              </div>
              <div className="bg-white/80 rounded-2xl p-6 border border-gold-500/10 shadow-sm">
                <div className="w-12 h-12 bg-green-500/10 rounded-full flex items-center justify-center mb-4">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-wine-900/60 text-sm mb-1">Active Bookings</h3>
                <p className="text-3xl font-serif text-wine-900">{activeBookings.length}</p>
              </div>
              <div className="bg-white/80 rounded-2xl p-6 border border-gold-500/10 shadow-sm">
                <div className="w-12 h-12 bg-blue-500/10 rounded-full flex items-center justify-center mb-4">
                  <IndianRupee className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-wine-900/60 text-sm mb-1">Pending Requests</h3>
                <p className="text-3xl font-serif text-wine-900">{pendingBookings.length}</p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="properties">
            {isAddingProperty ? (
              <AddPropertyForm 
                token={token!} 
                onCancel={() => setIsAddingProperty(false)} 
                onSuccess={() => { setIsAddingProperty(false); fetchData(); }} 
              />
            ) : properties.length === 0 ? (
              <div className="bg-white/50 rounded-2xl p-12 border border-gold-500/10 text-center">
                <Building2 className="w-12 h-12 text-gold-500/50 mx-auto mb-4" />
                <h3 className="text-xl font-serif text-wine-900 mb-2">No properties listed</h3>
                <p className="text-wine-900/60">Start earning by listing your first student stay.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(prop => (
                  <div key={prop.id} className="bg-white/80 rounded-2xl border border-gold-500/10 overflow-hidden shadow-sm">
                    <img src={prop.mainImage} alt={prop.title} className="w-full h-48 object-cover" />
                    <div className="p-5">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-medium text-wine-900 truncate pr-2">{prop.title}</h3>
                        <Badge variant="outline">{prop.type}</Badge>
                      </div>
                      <p className="text-wine-900/60 text-sm flex items-center mb-4">
                        <MapPin className="w-3 h-3 mr-1" /> {prop.location.address}
                      </p>
                      <div className="flex justify-between items-center text-sm font-medium">
                        <span className="text-gold-600">₹{prop.price.min.toLocaleString('en-IN')}/mo</span>
                        <span className="text-wine-900/60">{prop.views} views</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings">
            <div className="space-y-4">
              {bookings.length === 0 ? (
                <div className="bg-white/50 rounded-2xl p-12 border border-gold-500/10 text-center">
                  <Search className="w-12 h-12 text-gold-500/50 mx-auto mb-4" />
                  <h3 className="text-xl font-serif text-wine-900 mb-2">No booking requests yet</h3>
                </div>
              ) : (
                bookings.map(booking => (
                  <div key={booking.id} className="bg-white/80 rounded-2xl p-6 border border-gold-500/10 shadow-sm flex flex-col md:flex-row gap-6 items-start md:items-center justify-between">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-lg font-medium text-wine-900">{booking.propertyTitle}</h3>
                        {getStatusBadge(booking.status)}
                      </div>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mt-3">
                        <div>
                          <p className="text-wine-900/50 mb-1">Student</p>
                          <p className="text-wine-900 font-medium">{booking.user.name}</p>
                        </div>
                        <div>
                          <p className="text-wine-900/50 mb-1">Contact</p>
                          <p className="text-wine-900">{booking.user.phone}</p>
                        </div>
                        <div>
                          <p className="text-wine-900/50 mb-1">Move In</p>
                          <p className="text-wine-900">{new Date(booking.moveInDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <p className="text-wine-900/50 mb-1">Total Rent</p>
                          <p className="text-wine-900 font-medium">₹{booking.totalAmount.toLocaleString('en-IN')}</p>
                        </div>
                      </div>
                      {booking.specialRequests && (
                        <div className="mt-4 p-3 bg-gold-500/5 rounded-lg text-sm text-wine-900/80 italic">
                          "{booking.specialRequests}"
                        </div>
                      )}
                    </div>
                    
                    {booking.status === 'pending' && (
                      <div className="flex gap-2 w-full md:w-auto mt-4 md:mt-0">
                        <Button 
                          onClick={() => updateBookingStatus(booking.id, 'rejected')}
                          variant="outline" 
                          className="flex-1 border-red-500/50 text-red-600 hover:bg-red-50 hover:border-red-500"
                        >
                          <X className="w-4 h-4 mr-1" /> Reject
                        </Button>
                        <Button 
                          onClick={() => updateBookingStatus(booking.id, 'approved')}
                          className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Check className="w-4 h-4 mr-1" /> Approve
                        </Button>
                      </div>
                    )}
                  </div>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
