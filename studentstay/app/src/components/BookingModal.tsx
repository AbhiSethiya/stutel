import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { type Property } from '../data/properties';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { X, Check, CreditCard, Shield, UserCircle2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '../context/AuthContext';

interface BookingModalProps {
  property: Property;
  onClose: () => void;
  onBook: () => void;
}

export function BookingModal({ property, onClose, onBook }: BookingModalProps) {
  const navigate = useNavigate();
  const { user, token, isAuthenticated } = useAuth();
  const [step, setStep] = useState<'auth_required' | 'details' | 'payment' | 'confirmation'>(
    isAuthenticated ? 'details' : 'auth_required'
  );
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    moveInDate: '',
    duration: '6',
    roomId: property.rooms[0]?.id || '',
    specialRequests: '',
  });
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSubmit = async () => {
    if (step === 'details') {
      if (!formData.name || !formData.email || !formData.phone || !formData.moveInDate) {
        toast.error('Please fill in all required fields');
        return;
      }
      setStep('payment');
    } else if (step === 'payment') {
      setIsProcessing(true);
      
      try {
        const API_URL = import.meta.env.VITE_API_URL || '';
        const res = await fetch(`${API_URL}/api/bookings`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify({
            propertyId: property.id,
            roomId: formData.roomId,
            moveInDate: formData.moveInDate,
            duration: parseInt(formData.duration),
            specialRequests: formData.specialRequests
          })
        });

        if (res.ok) {
          setStep('confirmation');
          toast.success('Booking confirmed!');
        } else {
          const error = await res.json();
          toast.error(error.error || 'Failed to process booking');
        }
      } catch (err) {
        toast.error('Network error. Please try again.');
        console.error(err);
      } finally {
        setIsProcessing(false);
      }
    }
  };

  const selectedRoom = property.rooms.find(r => r.id === formData.roomId);
  const monthlyRent = selectedRoom?.price || property.price.min;
  const deposit = property.price.deposit;
  const totalFirstMonth = monthlyRent + deposit;

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/80 backdrop-blur-sm">
      <div className="bg-white/95 rounded-t-2xl sm:rounded-2xl w-full max-w-2xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gold-500/10">
          <h2 className="text-xl font-serif text-wine-900">
            {step === 'auth_required' && 'Sign In Required'}
            {step === 'details' && 'Book Your Stay'}
            {step === 'payment' && 'Payment Details'}
            {step === 'confirmation' && 'Booking Confirmed!'}
          </h2>
          <button onClick={onClose} className="text-wine-900/60 hover:text-wine-900">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {step === 'auth_required' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <UserCircle2 className="w-10 h-10 text-gold-500" />
              </div>
              <h3 className="text-2xl font-serif text-wine-900 mb-2">Create an account to book</h3>
              <p className="text-wine-900/60 mb-8 max-w-md mx-auto">
                You need to be logged in to book a property. Sign in to your existing account or create a new one in seconds.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  onClick={() => {
                    onClose();
                    navigate('/login');
                  }}
                  variant="outline"
                  className="border-gold-500/20 text-wine-900 hover:bg-gold-500/10 h-12 px-8"
                >
                  Log In
                </Button>
                <Button 
                  onClick={() => {
                    onClose();
                    navigate('/signup');
                  }}
                  className="bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium h-12 px-8 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:-translate-y-0.5 transition-all"
                >
                  Sign Up
                </Button>
              </div>
            </div>
          )}

          {step === 'details' && (
            <div className="space-y-6">
              {/* Property Summary */}
              <div className="flex gap-4 p-4 bg-gold-500/5 rounded-xl">
                <img 
                  src={property.mainImage} 
                  alt={property.title}
                  className="w-24 h-24 object-cover rounded-lg"
                />
                <div>
                  <h3 className="text-wine-900 font-medium">{property.title}</h3>
                  <p className="text-wine-900/60 text-sm">{property.location.address}</p>
                  <p className="text-gold-400 font-medium mt-2">
                    ₹{monthlyRent.toLocaleString('en-IN')}/month
                  </p>
                </div>
              </div>

              {/* Form */}
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-wine-900/80">Full Name *</Label>
                    <Input
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="John Doe"
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                  <div>
                    <Label className="text-wine-900/80">Email *</Label>
                    <Input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="john@example.com"
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-wine-900/80">Phone *</Label>
                    <Input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+91 98765 43210"
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                  <div>
                    <Label className="text-wine-900/80">Move-in Date *</Label>
                    <Input
                      type="date"
                      value={formData.moveInDate}
                      onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <Label className="text-wine-900/80">Stay Duration</Label>
                    <select
                      value={formData.duration}
                      onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                      className="w-full h-10 px-3 bg-gold-500/5 border border-gold-500/10 rounded-md text-wine-900"
                    >
                      <option value="3" className="bg-white/80">3 months</option>
                      <option value="6" className="bg-white/80">6 months</option>
                      <option value="9" className="bg-white/80">9 months</option>
                      <option value="12" className="bg-white/80">12 months</option>
                    </select>
                  </div>
                  <div>
                    <Label className="text-wine-900/80">Room Type</Label>
                    <select
                      value={formData.roomId}
                      onChange={(e) => setFormData({ ...formData, roomId: e.target.value })}
                      className="w-full h-10 px-3 bg-gold-500/5 border border-gold-500/10 rounded-md text-wine-900"
                    >
                      {property.rooms.map((room) => (
                        <option key={room.id} value={room.id} className="bg-white/80">
                          {room.name} - ₹{room.price.toLocaleString('en-IN')}/mo
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <Label className="text-wine-900/80">Special Requests</Label>
                  <textarea
                    value={formData.specialRequests}
                    onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                    placeholder="Any special requirements or questions..."
                    rows={3}
                    className="w-full px-3 py-2 bg-gold-500/5 border border-gold-500/10 rounded-md text-wine-900 placeholder:text-wine-900/40 resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              {/* Price Breakdown */}
              <div className="bg-gold-500/5 rounded-xl p-4 space-y-3">
                <h3 className="text-wine-900 font-medium mb-4">Price Details</h3>
                <div className="flex justify-between text-wine-900/60">
                  <span>Monthly Rent</span>
                  <span>₹{monthlyRent.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-wine-900/60">
                  <span>Security Deposit</span>
                  <span>₹{deposit.toLocaleString('en-IN')}</span>
                </div>
                <div className="border-t border-gold-500/10 pt-3 flex justify-between text-wine-900 font-medium">
                  <span>Total First Month</span>
                  <span>₹{totalFirstMonth.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {/* Payment Form */}
              <div className="space-y-4">
                <div>
                  <Label className="text-wine-900/80">Card Number</Label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-wine-900/40" />
                    <Input
                      placeholder="1234 5678 9012 3456"
                      className="pl-10 bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label className="text-wine-900/80">Expiry Date</Label>
                    <Input
                      placeholder="MM/YY"
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                  <div>
                    <Label className="text-wine-900/80">CVV</Label>
                    <Input
                      placeholder="123"
                      className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                    />
                  </div>
                </div>

                <div>
                  <Label className="text-wine-900/80">Cardholder Name</Label>
                  <Input
                    placeholder="John Doe"
                    className="bg-gold-500/5 border-gold-500/10 text-wine-900"
                  />
                </div>
              </div>

              {/* Security Note */}
              <div className="flex items-center gap-2 text-wine-900/60 text-sm">
                <Shield className="w-4 h-4" />
                <span>Your payment is secured with 256-bit SSL encryption</span>
              </div>
            </div>
          )}

          {step === 'confirmation' && (
            <div className="text-center py-8">
              <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-wine-900" />
              </div>
              <h3 className="text-2xl font-serif text-wine-900 mb-2">Booking Confirmed!</h3>
              <p className="text-wine-900/60 mb-6">
                We've sent a confirmation email to {formData.email}
              </p>
              
              <div className="bg-gold-500/5 rounded-xl p-6 text-left max-w-md mx-auto">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-wine-900/60">Property</span>
                    <span className="text-wine-900">{property.title}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-wine-900/60">Move-in Date</span>
                    <span className="text-wine-900">{formData.moveInDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-wine-900/60">Duration</span>
                    <span className="text-wine-900">{formData.duration} months</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-wine-900/60">Monthly Rent</span>
                    <span className="text-wine-900">₹{monthlyRent.toLocaleString('en-IN')}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        {step !== 'auth_required' && (
          <div className="p-6 border-t border-gold-500/10">
            {step === 'confirmation' ? (
              <Button 
                onClick={() => {
                  onClose();
                  onBook();
                }}
                className="w-full bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium h-12 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:-translate-y-0.5 transition-all"
              >
                Done
              </Button>
            ) : (
              <div className="flex gap-4">
                {step === 'payment' && (
                  <Button 
                    variant="outline"
                    onClick={() => setStep('details')}
                    className="flex-1 border-gold-500/20 text-wine-900 hover:bg-gold-500/10 h-12"
                  >
                    Back
                  </Button>
                )}
                <Button 
                  onClick={handleSubmit}
                  disabled={isProcessing}
                  className="flex-1 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium h-12 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:-translate-y-0.5 transition-all"
                >
                  {isProcessing ? (
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 border-2 border-wine-100/30 border-t-wine-100 rounded-full animate-spin" />
                      Processing...
                    </span>
                  ) : step === 'details' ? (
                    'Continue to Payment'
                  ) : (
                    'Complete Booking'
                  )}
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
