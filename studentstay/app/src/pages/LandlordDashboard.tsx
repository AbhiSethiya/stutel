import { useNavigate } from 'react-router-dom';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { AddPropertyForm } from '../components/AddPropertyForm';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogDescription, AlertDialogFooter, AlertDialogCancel, AlertDialogAction } from '../components/ui/alert-dialog';
import { Building2, Calendar, IndianRupee, MapPin, Search, Check, X, Pencil, Trash2, AlertTriangle, ToggleLeft, ToggleRight, Save } from 'lucide-react';
import { toast } from 'sonner';

interface EditableProperty {
  id: string;
  title: string;
  type: string;
  description: string;
  shortDescription: string;
  mainImage: string;
  price: { min: number; max: number; deposit: number; period: string; utilities: string };
  verified: boolean;
  featured: boolean;
  [key: string]: any;
}


export function LandlordDashboard() {
  const navigate = useNavigate();
  const { user, token } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [properties, setProperties] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isAddingProperty, setIsAddingProperty] = useState(false);
  const [editingProperty, setEditingProperty] = useState<EditableProperty | null>(null);
  const [isSavingProperty, setIsSavingProperty] = useState(false);
  const [confirmDialog, setConfirmDialog] = useState<{isOpen: boolean, title: string, description: string, action: () => void} | null>(null);
  const API_URL = import.meta.env.VITE_API_URL || '';

  const handleEditProperty = (property: any) => {
    setEditingProperty(JSON.parse(JSON.stringify(property)));
  };

  const updateEditField = (field: string, value: any) => {
    if (!editingProperty) return;
    setEditingProperty({ ...editingProperty, [field]: value });
  };

  const updatePriceField = (field: string, value: any) => {
    if (!editingProperty) return;
    setEditingProperty({
      ...editingProperty,
      price: { ...editingProperty.price, [field]: value }
    });
  };

  const handleSaveProperty = async () => {
    if (!editingProperty) return;
    setIsSavingProperty(true);
    try {
      const res = await fetch(`${API_URL}/api/properties/${editingProperty.id}/landlord`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify(editingProperty)
      });
      if (res.ok) {
        toast.success('Property updated successfully');
        setEditingProperty(null);
        fetchData();
      } else {
        toast.error((await res.json()).error || 'Failed to update property');
      }
    } catch (err) {
      toast.error('Network error');
    } finally {
      setIsSavingProperty(false);
    }
  };

  const handleDeleteProperty = (id: string) => {
    setConfirmDialog({
      isOpen: true,
      title: 'Delete Property',
      description: 'Are you sure you want to completely remove this property listing from the platform?',
      action: async () => {
        try {
          const res = await fetch(`${API_URL}/api/properties/${id}/landlord`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` }
          });
          if (res.ok) {
            toast.success('Property deleted successfully');
            fetchData();
          } else {
            toast.error('Failed to delete property');
          }
        } catch (err) {
          toast.error('An error occurred');
        }
      }
    });
  };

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
      {/* ─── Global Confirm Dialog ────────────────────────────────────────────── */}
      <AlertDialog open={confirmDialog?.isOpen} onOpenChange={(open) => { if (!open) setConfirmDialog(null); }}>
        <AlertDialogContent className="bg-white/90 backdrop-blur-xl border border-gold-500/10 shadow-2xl rounded-2xl sm:max-w-[425px]">
          <AlertDialogHeader>
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mb-2">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
            <AlertDialogTitle className="font-serif text-2xl text-wine-900">{confirmDialog?.title}</AlertDialogTitle>
            <AlertDialogDescription className="text-wine-900/60 leading-relaxed pt-2">
              {confirmDialog?.description}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="mt-6 gap-2 sm:gap-0">
            <AlertDialogCancel 
              onClick={() => setConfirmDialog(null)}
              className="border-gold-500/20 text-wine-900/60 hover:bg-gold-500/5 hover:text-wine-900 rounded-xl px-6"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction 
              onClick={() => {
                confirmDialog?.action();
                setConfirmDialog(null);
              }}
              className="bg-red-500 hover:bg-red-600 text-white rounded-xl px-6"
            >
              Confirm Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* ─── Property Edit Modal ─────────────────────────────────────────── */}
      {editingProperty && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4" onClick={() => setEditingProperty(null)}>
          <div
            className="bg-white rounded-2xl shadow-2xl border border-gold-500/10 w-full max-w-3xl max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gold-500/10 px-6 py-4 flex items-center justify-between rounded-t-2xl z-10">
              <div>
                <h2 className="text-xl font-serif text-wine-900">Edit Property</h2>
                <p className="text-xs text-wine-900/40 font-mono mt-0.5">ID: {editingProperty.id}</p>
              </div>
              <button
                onClick={() => setEditingProperty(null)}
                className="p-2 hover:bg-gold-500/5 rounded-lg transition-colors text-wine-900/60 hover:text-wine-900"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="px-6 py-6 space-y-6">
              {/* Basic Info Section */}
              <div>
                <h3 className="text-sm font-semibold text-wine-900 uppercase tracking-wider mb-3">Basic Information</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2 sm:col-span-2">
                    <Label className="text-wine-900/80 text-sm">Title</Label>
                    <Input
                      value={editingProperty.title || ''}
                      onChange={(e) => updateEditField('title', e.target.value)}
                      className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Type</Label>
                    <select
                      value={editingProperty.type || 'single'}
                      onChange={(e) => updateEditField('type', e.target.value)}
                      className="w-full h-10 px-3 bg-gold-500/5 border border-gold-500/15 text-wine-900 rounded-xl text-sm focus:border-gold-500 focus:ring-gold-500/20 outline-none"
                    >
                      <option value="single">Single Room</option>
                      <option value="shared">Shared Room</option>
                      <option value="hostel">Hostel</option>
                      <option value="apartment">Apartment</option>
                    </select>
                  </div>
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="text-wine-900/80 text-sm">Main Image URL</Label>
                        <Input
                          value={editingProperty.mainImage || ''}
                          onChange={(e) => updateEditField('mainImage', e.target.value)}
                          className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                          placeholder="https://..."
                        />
                      </div>

                      {/* Image Preview */}
                      <div className="relative aspect-video rounded-xl overflow-hidden bg-gold-500/5 border border-gold-500/10">
                        {editingProperty.mainImage ? (
                          <img 
                            src={editingProperty.mainImage} 
                            alt="Property preview" 
                            className="w-full h-full object-cover transition-opacity duration-300"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop';
                            }}
                          />
                        ) : (
                          <div className="absolute inset-0 flex flex-col items-center justify-center text-wine-900/20 gap-2">
                            <div className="w-12 h-12 rounded-full bg-gold-500/5 flex items-center justify-center">
                              <Save className="w-6 h-6" />
                            </div>
                            <p className="text-xs font-medium">Add an image URL to see preview</p>
                          </div>
                        )}
                      </div>
                    </div>
                </div>
              </div>

              {/* Description */}
              <div>
                <h3 className="text-sm font-semibold text-wine-900 uppercase tracking-wider mb-3">Description</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Short Description</Label>
                    <Input
                      value={editingProperty.shortDescription || ''}
                      onChange={(e) => updateEditField('shortDescription', e.target.value)}
                      className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Full Description</Label>
                    <textarea
                      value={editingProperty.description || ''}
                      onChange={(e) => updateEditField('description', e.target.value)}
                      rows={4}
                      className="w-full px-3 py-2 bg-gold-500/5 border border-gold-500/15 text-wine-900 rounded-xl text-sm focus:border-gold-500 focus:ring-gold-500/20 outline-none resize-none"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing */}
              <div>
                <h3 className="text-sm font-semibold text-wine-900 uppercase tracking-wider mb-3">Pricing</h3>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Min Price (₹)</Label>
                    <Input
                      type="number"
                      value={editingProperty.price?.min || 0}
                      onChange={(e) => updatePriceField('min', parseInt(e.target.value) || 0)}
                      className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Max Price (₹)</Label>
                    <Input
                      type="number"
                      value={editingProperty.price?.max || 0}
                      onChange={(e) => updatePriceField('max', parseInt(e.target.value) || 0)}
                      className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Deposit (₹)</Label>
                    <Input
                      type="number"
                      value={editingProperty.price?.deposit || 0}
                      onChange={(e) => updatePriceField('deposit', parseInt(e.target.value) || 0)}
                      className="bg-gold-500/5 border-gold-500/15 text-wine-900 rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-wine-900/80 text-sm">Utilities</Label>
                    <select
                      value={editingProperty.price?.utilities || 'included'}
                      onChange={(e) => updatePriceField('utilities', e.target.value)}
                      className="w-full h-10 px-3 bg-gold-500/5 border border-gold-500/15 text-wine-900 rounded-xl text-sm focus:border-gold-500 focus:ring-gold-500/20 outline-none"
                    >
                      <option value="included">Included</option>
                      <option value="excluded">Excluded</option>
                      <option value="partial">Partial</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Toggles */}
              <div>
                <h3 className="text-sm font-semibold text-wine-900 uppercase tracking-wider mb-3">Status</h3>
                <div className="flex flex-wrap gap-4">
                  <button
                    onClick={() => updateEditField('verified', !editingProperty.verified)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${
                      editingProperty.verified
                        ? 'bg-blue-50 border-blue-200 text-blue-700'
                        : 'bg-gold-500/5 border-gold-500/15 text-wine-900/60'
                    }`}
                  >
                    {editingProperty.verified ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                    Verified
                    {editingProperty.verified && <Check className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => updateEditField('featured', !editingProperty.featured)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border transition-all text-sm font-medium ${
                      editingProperty.featured
                        ? 'bg-gold-50 border-gold-300 text-gold-700'
                        : 'bg-gold-500/5 border-gold-500/15 text-wine-900/60'
                    }`}
                  >
                    {editingProperty.featured ? <ToggleRight className="w-5 h-5" /> : <ToggleLeft className="w-5 h-5" />}
                    Featured
                    {editingProperty.featured && <Check className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 bg-white border-t border-gold-500/10 px-6 py-4 flex items-center justify-end gap-3 rounded-b-2xl">
              <Button
                variant="outline"
                onClick={() => setEditingProperty(null)}
                className="border-gold-500/30 text-wine-900/70"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSaveProperty}
                disabled={isSavingProperty}
                className="bg-gold-500 hover:bg-gold-600 text-wine-100 gap-2"
              >
                {isSavingProperty ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <>
                    <Save className="w-4 h-4" /> Save Changes
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      )}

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
                      <div className="flex justify-between items-center text-sm font-medium mb-4">
                        <span className="text-gold-600">₹{prop.price.min.toLocaleString('en-IN')}/mo</span>
                        <span className="text-wine-900/60">{prop.views} views</span>
                      </div>
                      <div className="flex gap-2">
                        <Button 
                          onClick={() => handleEditProperty(prop)} 
                          variant="outline" 
                          className="flex-1 border-gold-500/20 text-wine-900 hover:bg-gold-500/5"
                        >
                          <Pencil className="w-4 h-4 mr-1.5" /> Edit
                        </Button>
                        <Button 
                          onClick={() => handleDeleteProperty(prop.id)} 
                          variant="outline" 
                          className="px-3 border-red-500/20 text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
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
