import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { AlertCircle, Building2, MapPin, Image as ImageIcon, DollarSign } from 'lucide-react';
import { toast } from 'sonner';

interface AddPropertyFormProps {
  token: string;
  onSuccess: () => void;
  onCancel: () => void;
}

export function AddPropertyForm({ token, onSuccess, onCancel }: AddPropertyFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '',
    type: 'Apartment',
    address: '',
    city: 'Indore',
    nearUniversity: 'DAVV Takshashila',
    distance: '1.0',
    price: '',
    description: '',
    imageUrl: '',
  });

  const updateField = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { title, type, address, city, nearUniversity, distance, price, description, imageUrl } = formData;

    if (!title || !address || !price) {
      setError('Title, address, and price are required.');
      return;
    }

    setIsSubmitting(true);

    try {
      const payload = {
        title,
        type: type.toLowerCase(),
        description,
        shortDescription: description.substring(0, 100) + '...',
        location: {
          address,
          city,
          state: 'Madhya Pradesh',
          zipCode: '452001',
          country: 'India',
          coordinates: { lat: 22.7196, lng: 75.8577 }, // Default Indore Center
          nearUniversity: nearUniversity + ' Campus',
          distanceToUniversity: distance + ' km',
          nearbyPlaces: []
        },
        images: imageUrl ? [imageUrl] : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80'],
        price: {
          min: Number(price),
          max: Number(price),
          period: 'month',
          deposit: Number(price) * 2,
          utilities: 'not included'
        },
        amenities: [
          { name: 'WiFi', category: 'connectivity' },
          { name: '24/7 Security', category: 'safety' }
        ],
        rooms: [
          {
            id: `room-${Date.now()}`,
            name: 'Standard Room',
            type: 'private',
            price: Number(price),
            pricePeriod: 'month',
            size: '150 sq ft',
            bedType: 'Single Bed',
            maxOccupancy: 1,
            available: true,
            description: 'Cozy private room',
            images: imageUrl ? [imageUrl] : ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80']
          }
        ],
        availability: {
          availableFrom: new Date().toISOString().split('T')[0],
          minimumStay: '3 months',
          instantBook: true
        },
        houseRules: ['No smoking indoors', 'Quiet hours after 10 PM'],
        features: ['Furnished', 'Secure Entry'],
        verified: false,
        featured: false
      };

      const API_URL = import.meta.env.VITE_API_URL || '';
      const res = await fetch(`${API_URL}/api/properties`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        toast.success('Property listed successfully! It will appear on the map at Indore center.');
        onSuccess();
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to list property');
      }
    } catch (err) {
      setError('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-white/80 rounded-2xl p-6 border border-gold-500/10 shadow-sm animate-fade-in">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-serif text-wine-900">List a New Property</h2>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-50 text-red-700 text-sm rounded-lg">
            <AlertCircle className="w-4 h-4" />
            <span>{error}</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-wine-900/80">Property Title</Label>
            <div className="relative">
              <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
              <Input
                value={formData.title}
                onChange={e => updateField('title', e.target.value)}
                placeholder="e.g. Sunny Studio near DAVV"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Property Type</Label>
            <select
              className="flex h-10 w-full rounded-md border border-wine-900/10 bg-white px-3 py-2 text-sm ring-offset-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/20"
              value={formData.type}
              onChange={e => updateField('type', e.target.value)}
            >
              <option value="Apartment">Apartment</option>
              <option value="Hostel">Hostel</option>
              <option value="PG">PG</option>
              <option value="Studio">Studio</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Address line</Label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
              <Input
                value={formData.address}
                onChange={e => updateField('address', e.target.value)}
                placeholder="42 Bhawarkua Main Rd"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">City</Label>
            <Input
              value={formData.city}
              onChange={e => updateField('city', e.target.value)}
              className="bg-gold-500/5 cursor-not-allowed"
              readOnly
            />
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Near University</Label>
            <select
              className="flex h-10 w-full rounded-md border border-wine-900/10 bg-white px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500/20"
              value={formData.nearUniversity}
              onChange={e => updateField('nearUniversity', e.target.value)}
            >
              <option value="DAVV Takshashila">DAVV Takshashila</option>
              <option value="SGSITS">SGSITS</option>
              <option value="Medicaps">Medicaps</option>
              <option value="NMIMS">NMIMS</option>
              <option value="Symbiosis">Symbiosis</option>
              <option value="Prestige">Prestige Institute</option>
              <option value="IIT">IIT Indore</option>
              <option value="IIM">IIM Indore</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Distance (km)</Label>
            <Input
              type="number"
              step="0.1"
              value={formData.distance}
              onChange={e => updateField('distance', e.target.value)}
              placeholder="1.0"
            />
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Monthly Rent (₹)</Label>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
              <Input
                type="number"
                value={formData.price}
                onChange={e => updateField('price', e.target.value)}
                placeholder="8000"
                className="pl-10"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label className="text-wine-900/80">Main Image URL</Label>
            <div className="relative">
              <ImageIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
              <Input
                value={formData.imageUrl}
                onChange={e => updateField('imageUrl', e.target.value)}
                placeholder="https://images.unsplash..."
                className="pl-10"
              />
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <Label className="text-wine-900/80">Description</Label>
          <Textarea
            value={formData.description}
            onChange={e => updateField('description', e.target.value)}
            placeholder="Tell students about your property..."
            className="min-h-[100px] resize-y"
          />
        </div>

        <div className="flex justify-end gap-3 pt-4 border-t border-gold-500/10">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting} className="bg-gold-500 hover:bg-gold-600 text-wine-100">
            {isSubmitting ? 'Listing...' : 'List Property'}
          </Button>
        </div>
      </form>
    </div>
  );
}
