import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Users, Home, CalendarCheck, ShieldAlert, Trash2, IndianRupee, Activity } from 'lucide-react';
import { toast } from 'sonner';

export function AdminDashboard() {
  const { token, user } = useAuth();
  const [activeTab, setActiveTab] = useState('overview');
  const [metrics, setMetrics] = useState<any>(null);
  const [users, setUsers] = useState<any[]>([]);
  const [properties, setProperties] = useState<any[]>([]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isIngesting, setIsIngesting] = useState(false);
  const [selectedUsers, setSelectedUsers] = useState<Set<number>>(new Set());
  const [selectedProperties, setSelectedProperties] = useState<Set<string>>(new Set());
  const API_URL = import.meta.env.VITE_API_URL || '';

  const toggleUserSelection = (id: number) => {
    setSelectedUsers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const toggleAllUsers = () => {
    if (selectedUsers.size === users.length) {
      setSelectedUsers(new Set());
    } else {
      setSelectedUsers(new Set(users.map(u => u.id)));
    }
  };

  const togglePropertySelection = (id: string) => {
    setSelectedProperties(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) newSet.delete(id);
      else newSet.add(id);
      return newSet;
    });
  };

  const toggleAllProperties = () => {
    if (selectedProperties.size === properties.length) {
      setSelectedProperties(new Set());
    } else {
      setSelectedProperties(new Set(properties.map(p => p.id)));
    }
  };

  const handleBulkDeleteUsers = async () => {
    if (selectedUsers.size === 0) return;
    if (!confirm(`Are you sure you want to permanently delete ${selectedUsers.size} users?`)) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/users/bulk-delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ids: Array.from(selectedUsers) })
      });
      if (res.ok) {
        toast.success(`Deleted ${selectedUsers.size} users.`);
        setSelectedUsers(new Set());
        fetchUsers();
        fetchMetrics();
      } else {
        const error = await res.json();
        toast.error(error.error || 'Failed to delete users.');
      }
    } catch (err) {
      toast.error('Network error during bulk delete.');
    }
  };

  const handleBulkDeleteProperties = async () => {
    if (selectedProperties.size === 0) return;
    if (!confirm(`Are you sure you want to permanently delete ${selectedProperties.size} properties?`)) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/properties/bulk-delete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
        body: JSON.stringify({ ids: Array.from(selectedProperties) })
      });
      if (res.ok) {
        toast.success(`Deleted ${selectedProperties.size} properties.`);
        setSelectedProperties(new Set());
        fetchProperties();
        fetchMetrics();
      } else {
        const error = await res.json();
        toast.error(error.error || 'Failed to delete properties.');
      }
    } catch (err) {
      toast.error('Network error during bulk delete.');
    }
  };

  const handleIngest = async () => {
    try {
      setIsIngesting(true);
      const res = await fetch(`${API_URL}/api/admin/ingest`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok) {
        toast.success(data.message || 'Ingestion completed successfully!');
        if (data.isMock) toast.info('Generated mock data as Google billing was disabled.');
        fetchProperties();
        fetchMetrics();
      } else {
        toast.error(data.error || 'Failed to ingest properties.');
      }
    } catch (err) {
      toast.error('Network error while ingesting.');
    } finally {
      setIsIngesting(false);
    }
  };

  const fetchMetrics = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/metrics`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setMetrics((await res.json()).metrics);
    } catch (err) { }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/users`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setUsers((await res.json()).users);
    } catch (err) { }
  };

  const fetchProperties = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/properties`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setProperties((await res.json()).properties);
    } catch (err) { }
  };

  const fetchBookings = async () => {
    try {
      const res = await fetch(`${API_URL}/api/admin/bookings`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) setBookings((await res.json()).bookings);
    } catch (err) { }
  };

  useEffect(() => {
    const loadData = async () => {
      setIsLoading(true);
      await Promise.all([fetchMetrics(), fetchUsers(), fetchProperties(), fetchBookings()]);
      setIsLoading(false);
    };
    if (user?.role === 'admin') {
      loadData();
    }
  }, [user, token, API_URL]);

  const handleDeleteUser = async (id: string) => {
    if (!confirm('Are you sure you want to permanently delete this user and all associated properties/bookings?')) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/users/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        toast.success('User deleted successfully');
        fetchUsers();
        fetchMetrics();
      } else {
        toast.error((await res.json()).error || 'Failed to delete');
      }
    } catch (err) {
      toast.error('An error occurred');
    }
  };

  const handleDeleteProperty = async (id: string) => {
    if (!confirm('Are you sure you want to completely remove this listing?')) return;
    try {
      const res = await fetch(`${API_URL}/api/admin/properties/${id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` }
      });
      if (res.ok) {
        toast.success('Property deleted successfully');
        fetchProperties();
        fetchMetrics();
      } else {
        toast.error('Failed to delete property');
      }
    } catch (err) {
      toast.error('An error occurred');
    }
  };

  if (!user || user.role !== 'admin') {
    return (
      <div className="min-h-screen pt-24 pb-12 bg-[#EFE9E1] flex items-center justify-center">
        <div className="text-center">
          <ShieldAlert className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-2xl font-serif text-wine-900 mb-2">Access Denied</h2>
          <p className="text-wine-900/60">You do not have administrative privileges to view this page.</p>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#EFE9E1] pt-24 pb-12">
      <div className="container-custom">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-wine-900">Platform Analytics</h1>
            <p className="text-wine-900/60 mt-1 text-sm sm:text-base">Master dashboard for system monitoring and moderation.</p>
          </div>
          <div className="flex items-center gap-3">
            <Button 
                onClick={handleIngest} 
                disabled={isIngesting} 
                className="bg-gold-500 hover:bg-gold-600 text-white gap-2 flex"
            >
                {isIngesting ? (
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"></path><path d="M12 12v9"></path><path d="m8 17 4 4 4-4"></path></svg>
                )}
                {isIngesting ? 'Ingesting...' : 'Ingest Properties'}
            </Button>
            <div className="px-3 sm:px-4 py-2 bg-red-100/50 text-red-700 rounded-lg flex items-center border border-red-200 flex-shrink-0">
              <ShieldAlert className="w-4 h-4 mr-2" />
              <span className="text-xs sm:text-sm font-medium">Super Admin</span>
            </div>
          </div>
        </div>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <div className="scrollable-x -mx-1 px-1">
            <TabsList className="bg-white/80 border border-gold-500/10 p-1 w-max min-w-full sm:w-auto">
              <TabsTrigger value="overview" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 flex items-center text-xs sm:text-sm">
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" /> Overview
              </TabsTrigger>
              <TabsTrigger value="users" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 flex items-center text-xs sm:text-sm">
                <Users className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" /> Users ({users.length})
              </TabsTrigger>
              <TabsTrigger value="properties" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 flex items-center text-xs sm:text-sm">
                <Home className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" /> Properties ({properties.length})
              </TabsTrigger>
              <TabsTrigger value="bookings" className="data-[state=active]:bg-gold-500 data-[state=active]:text-wine-100 flex items-center text-xs sm:text-sm">
                <CalendarCheck className="w-3.5 h-3.5 sm:w-4 sm:h-4 mr-1.5 sm:mr-2" /> Bookings ({bookings.length})
              </TabsTrigger>
            </TabsList>
          </div>

          {/* Overview Tab */}
          <TabsContent value="overview">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {[
                { label: 'Total Users', value: metrics?.users || 0, icon: Users, color: 'text-blue-500', bg: 'bg-blue-50' },
                { label: 'Platform Properties', value: metrics?.properties || 0, icon: Home, color: 'text-purple-500', bg: 'bg-purple-50' },
                { label: 'Total Bookings', value: metrics?.bookings || 0, icon: CalendarCheck, color: 'text-green-500', bg: 'bg-green-50' },
                { label: 'Processed Value', value: '₹' + (metrics?.revenue || 0).toLocaleString('en-IN'), icon: IndianRupee, color: 'text-gold-500', bg: 'bg-gold-50' }
              ].map((stat, i) => (
                <div key={i} className="bg-white rounded-xl p-4 sm:p-6 border border-gold-500/10 shadow-sm">
                  <div className="flex items-center justify-between mb-3 sm:mb-4">
                    <p className="text-wine-900/60 font-medium text-xs sm:text-sm">{stat.label}</p>
                    <div className={`p-2 sm:p-3 rounded-lg ${stat.bg}`}>
                      <stat.icon className={`w-4 h-4 sm:w-5 sm:h-5 ${stat.color}`} />
                    </div>
                  </div>
                  <h3 className="text-xl sm:text-3xl font-serif text-wine-900">{stat.value}</h3>
                </div>
              ))}
            </div>
          </TabsContent>

          {/* Users Tab */}
          <TabsContent value="users">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-serif text-wine-900">Platform Users</h2>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={handleBulkDeleteUsers}
                disabled={selectedUsers.size === 0}
                className="bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Selected ({selectedUsers.size})
              </Button>
            </div>
            <div className="bg-white rounded-xl border border-gold-500/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gold-500/5 text-wine-900 text-sm font-medium border-b border-gold-500/10">
                      <th className="p-4 w-12">
                        <input 
                          type="checkbox" 
                          className="rounded border-gold-500/30 text-gold-500 focus:ring-gold-500"
                          checked={users.length > 0 && selectedUsers.size === users.length}
                          onChange={toggleAllUsers}
                        />
                      </th>
                      <th className="p-4">Name</th>
                      <th className="p-4">Email / Phone</th>
                      <th className="p-4">Role</th>
                      <th className="p-4">Joined</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/10">
                    {users.map((u) => (
                      <tr key={u.id} className="hover:bg-gold-500/5 text-wine-900/80">
                        <td className="p-4">
                          <input 
                            type="checkbox" 
                            className="rounded border-gold-500/30 text-gold-500 focus:ring-gold-500"
                            checked={selectedUsers.has(u.id)}
                            onChange={() => toggleUserSelection(u.id)}
                            disabled={u.id === user.id}
                          />
                        </td>
                        <td className="p-4 font-medium text-wine-900">{u.name}</td>
                        <td className="p-4">
                          <div>{u.email}</div>
                          <div className="text-xs text-wine-900/40">{u.phone}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded text-xs font-semibold capitalize ${
                            u.role === 'admin' ? 'bg-red-100 text-red-700' :
                            u.role === 'landlord' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                          }`}>
                            {u.role}
                          </span>
                        </td>
                        <td className="p-4 text-sm">{new Date(u.created_at).toLocaleDateString()}</td>
                        <td className="p-4 text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleDeleteUser(u.id)}
                            disabled={u.id === user.id}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Properties Tab */}
          <TabsContent value="properties">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-serif text-wine-900">Properties Listing</h2>
              <Button 
                variant="destructive" 
                size="sm" 
                onClick={handleBulkDeleteProperties}
                disabled={selectedProperties.size === 0}
                className="bg-red-500 hover:bg-red-600 text-white flex items-center gap-2"
              >
                <Trash2 className="w-4 h-4" />
                Delete Selected ({selectedProperties.size})
              </Button>
            </div>
            <div className="bg-white rounded-xl border border-gold-500/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[600px]">
                  <thead>
                    <tr className="bg-gold-500/5 text-wine-900 text-sm font-medium border-b border-gold-500/10">
                      <th className="p-4 w-12">
                        <input 
                          type="checkbox" 
                          className="rounded border-gold-500/30 text-gold-500 focus:ring-gold-500"
                          checked={properties.length > 0 && selectedProperties.size === properties.length}
                          onChange={toggleAllProperties}
                        />
                      </th>
                      <th className="p-4">Property ID</th>
                      <th className="p-4">Title</th>
                      <th className="p-4">Owner</th>
                      <th className="p-4">Price / Mo</th>
                      <th className="p-4 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/10">
                    {properties.map((p) => (
                      <tr key={p.id} className="hover:bg-gold-500/5 text-wine-900/80">
                        <td className="p-4">
                          <input 
                            type="checkbox" 
                            className="rounded border-gold-500/30 text-gold-500 focus:ring-gold-500"
                            checked={selectedProperties.has(p.id)}
                            onChange={() => togglePropertySelection(p.id)}
                          />
                        </td>
                        <td className="p-4 text-xs font-mono">{p.id}</td>
                        <td className="p-4 font-medium text-wine-900">
                          <div className="line-clamp-1">{p.title}</div>
                          <div className="text-xs text-wine-900/40 uppercase">{p.type}</div>
                        </td>
                        <td className="p-4">{p.owner}</td>
                        <td className="p-4">₹{p.price.min.toLocaleString('en-IN')}</td>
                        <td className="p-4 text-right">
                          <Button 
                            variant="ghost" 
                            size="sm" 
                            onClick={() => handleDeleteProperty(p.id)}
                            className="text-red-500 hover:text-red-600 hover:bg-red-50"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>

          {/* Bookings Tab */}
          <TabsContent value="bookings">
            <div className="bg-white rounded-xl border border-gold-500/10 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="bg-gold-500/5 text-wine-900 text-sm font-medium border-b border-gold-500/10">
                      <th className="p-4">Booking ID</th>
                      <th className="p-4">Student</th>
                      <th className="p-4">Property</th>
                      <th className="p-4">Total Amount</th>
                      <th className="p-4">Status</th>
                      <th className="p-4">Requested On</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gold-500/10">
                    {bookings.map((b) => (
                      <tr key={b.id} className="hover:bg-gold-500/5 text-wine-900/80">
                        <td className="p-4 text-xs font-mono">#{b.id}</td>
                        <td className="p-4 font-medium text-wine-900">{b.student_name}</td>
                        <td className="p-4">
                          <div className="line-clamp-1 w-48">{b.property_title}</div>
                          <div className="text-xs text-wine-900/40">Move-in: {new Date(b.move_in_date).toLocaleDateString()}</div>
                        </td>
                        <td className="p-4">₹{(b.total_amount || 0).toLocaleString('en-IN')}</td>
                        <td className="p-4">
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            b.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                            b.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                            b.status === 'rejected' || b.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                            'bg-yellow-100 text-yellow-700'
                          }`}>
                            {b.status.toUpperCase()}
                          </span>
                        </td>
                        <td className="p-4 text-sm">{new Date(b.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
