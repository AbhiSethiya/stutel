import { useNavigate, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Building2, GraduationCap, Home, Phone, ArrowRight, AlertCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';

export function RoleSelectionPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { completeGoogleSignup } = useAuth();

  // Get Google data passed via navigate state
  const googleData = (location.state as any) || {};
  const { credential, googleProfile } = googleData;

  const [selectedRole, setSelectedRole] = useState<'student' | 'landlord' | null>(null);
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // If no google data, redirect to login
  if (!credential || !googleProfile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12" style={{ background: 'linear-gradient(135deg, #EFE9E1 0%, #E8DFD5 50%, #F5F0EA 100%)' }}>
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
          <h2 className="text-xl font-serif text-wine-900 mb-2">Session Expired</h2>
          <p className="text-wine-900/60 mb-6">Please try signing in with Google again.</p>
          <Button onClick={() => navigate('/login')} className="bg-gold-500 hover:bg-gold-600 text-wine-100">
            Back to Login
          </Button>
        </div>
      </div>
    );
  }

  const handleSubmit = async () => {
    if (!selectedRole) {
      setError('Please select how you want to use Stutel.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    const result = await completeGoogleSignup(credential, selectedRole, phone);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error || 'Something went wrong. Please try again.');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12" style={{ background: 'linear-gradient(135deg, #EFE9E1 0%, #E8DFD5 50%, #F5F0EA 100%)' }}>
      <div className="w-full max-w-lg">
        {/* Logo */}
        <div className="text-center mb-8">
          <button onClick={() => navigate('/')} className="inline-flex items-center gap-3 group">
            <Building2 className="w-10 h-10 text-gold-500 transition-transform duration-300 group-hover:scale-110" />
            <div className="flex flex-col items-start">
              <span className="font-serif text-2xl tracking-wide text-gold-500">Stutel</span>
              <span className="text-[10px] tracking-widest uppercase text-gold-400">Indore</span>
            </div>
          </button>
        </div>

        {/* Card */}
        <div className="bg-white/70 backdrop-blur-xl rounded-2xl shadow-xl border border-gold-500/10 overflow-hidden">
          {/* Header */}
          <div className="px-8 pt-8 pb-4">
            <h1 className="text-2xl font-serif text-wine-900 mb-1">Almost There!</h1>
            <p className="text-wine-900/60 text-sm">
              Welcome, <span className="font-medium text-wine-900">{googleProfile.name}</span>! Tell us how you'd like to use Stutel.
            </p>
          </div>

          <div className="px-8 pb-8 space-y-6">
            {/* Google Profile Info */}
            <div className="flex items-center gap-3 p-3 bg-gold-500/5 rounded-xl border border-gold-500/10">
              {googleProfile.avatar ? (
                <img src={googleProfile.avatar} alt="" className="w-10 h-10 rounded-full" />
              ) : (
                <div className="w-10 h-10 bg-gold-500/20 rounded-full flex items-center justify-center text-gold-500 font-serif text-lg">
                  {googleProfile.name?.charAt(0)?.toUpperCase() || 'G'}
                </div>
              )}
              <div className="min-w-0">
                <p className="text-sm font-medium text-wine-900 truncate">{googleProfile.name}</p>
                <p className="text-xs text-wine-900/50 truncate">{googleProfile.email}</p>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-fade-up">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Role Selection */}
            <div className="space-y-3">
              <Label className="text-wine-900/80 text-sm font-medium">I want to...</Label>
              <div className="grid grid-cols-2 gap-3">
                {/* Student */}
                <button
                  type="button"
                  onClick={() => setSelectedRole('student')}
                  className={`relative p-5 rounded-xl border-2 transition-all duration-300 text-left group hover:shadow-md ${
                    selectedRole === 'student'
                      ? 'border-gold-500 bg-gold-500/5 shadow-md shadow-gold-500/10'
                      : 'border-gold-500/15 bg-white/50 hover:border-gold-500/40'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                    selectedRole === 'student' ? 'bg-gold-500 text-white' : 'bg-gold-500/10 text-gold-500'
                  }`}>
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <h3 className="font-medium text-wine-900 mb-1">Find a Home</h3>
                  <p className="text-xs text-wine-900/50">I'm a student looking for accommodation</p>
                  {selectedRole === 'student' && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>

                {/* Landlord */}
                <button
                  type="button"
                  onClick={() => setSelectedRole('landlord')}
                  className={`relative p-5 rounded-xl border-2 transition-all duration-300 text-left group hover:shadow-md ${
                    selectedRole === 'landlord'
                      ? 'border-gold-500 bg-gold-500/5 shadow-md shadow-gold-500/10'
                      : 'border-gold-500/15 bg-white/50 hover:border-gold-500/40'
                  }`}
                >
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-colors ${
                    selectedRole === 'landlord' ? 'bg-gold-500 text-white' : 'bg-gold-500/10 text-gold-500'
                  }`}>
                    <Home className="w-6 h-6" />
                  </div>
                  <h3 className="font-medium text-wine-900 mb-1">List Property</h3>
                  <p className="text-xs text-wine-900/50">I want to list my property for students</p>
                  {selectedRole === 'landlord' && (
                    <div className="absolute top-3 right-3 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                      <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                  )}
                </button>
              </div>
            </div>

            {/* Phone Number (Optional) */}
            <div className="space-y-2">
              <Label htmlFor="role-phone" className="text-wine-900/80 text-sm font-medium">
                Phone Number <span className="text-wine-900/40">(optional)</span>
              </Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="role-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98765 43210"
                  className="pl-10 h-12 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20 transition-all"
                  autoComplete="tel"
                />
              </div>
              <p className="text-xs text-wine-900/40">You can always add or update this later in your profile.</p>
            </div>

            {/* Submit */}
            <Button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || !selectedRole}
              className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium rounded-xl transition-all duration-300 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:translate-y-[-1px] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-wine-100/30 border-t-wine-100 rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Continue
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
