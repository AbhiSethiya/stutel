import React from 'react';
import { X, Save, Check, ToggleLeft, ToggleRight } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';

export interface EditableProperty {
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

interface PropertyEditModalProps {
  property: EditableProperty;
  onClose: () => void;
  onSave: (property: EditableProperty) => Promise<void>;
  isSaving: boolean;
}

export function PropertyEditModal({ property, onClose, onSave, isSaving }: PropertyEditModalProps) {
  const [editingProperty, setEditingProperty] = React.useState<EditableProperty>({ ...property });

  const updateEditField = (field: string, value: any) => {
    setEditingProperty({ ...editingProperty, [field]: value });
  };

  const updatePriceField = (field: string, value: any) => {
    setEditingProperty({
      ...editingProperty,
      price: { ...editingProperty.price, [field]: value },
    });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4" onClick={onClose}>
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
            onClick={onClose}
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
                  className="w-full px-3 py-2 bg-gold-500/5 border border-gold-500/15 text-wine-900 rounded-xl text-sm focus:border-gold-500 focus:ring-gold-500/20 outline-none resize-none px-4"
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
                type="button"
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
                type="button"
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
            onClick={onClose}
            className="border-gold-500/30 text-wine-900/70"
          >
            Cancel
          </Button>
          <Button
            onClick={() => onSave(editingProperty)}
            disabled={isSaving}
            className="bg-wine-900 hover:bg-wine-800 text-gold-400 gap-2"
          >
            {isSaving ? (
              <>
                <span className="w-4 h-4 border-2 border-gold-400/30 border-t-gold-400 rounded-full animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
