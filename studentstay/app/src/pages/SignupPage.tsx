import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { Building2, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle, User, Phone } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';


export function SignupPage() {
  const navigate = useNavigate();
  const { signup, loginWithGoogle } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    isLandlord: false,
  });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const updateField = (field: string, value: string) => {
    setFormData({ ...formData, [field]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const { name, email, phone, password, confirmPassword, isLandlord } = formData;

    if (!name || !email || !phone || !password) {
      setError('Please fill in all fields.');
      return;
    }

    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }

    const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
    if (!phoneRegex.test(phone.replace(/\s/g, ''))) {
      setError('Please enter a valid phone number.');
      return;
    }

    setIsSubmitting(true);
    const result = await signup(name, email, phone, password, isLandlord);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error || 'Signup failed');
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setError('');
    setIsGoogleLoading(true);

    const credential = credentialResponse.credential;
    if (!credential) {
      setError('Google signup failed. No credential received.');
      setIsGoogleLoading(false);
      return;
    }

    const result = await loginWithGoogle(credential);
    setIsGoogleLoading(false);

    if (result.success) {
      if (result.isNewUser && result.googleProfile) {
        navigate('/select-role', {
          state: { credential, googleProfile: result.googleProfile },
        });
      } else {
        // Already has an account, just log them in
        navigate('/');
      }
    } else {
      setError(result.error || 'Google signup failed');
    }
  };

  const handleGoogleError = () => {
    setError('Google signup failed. Please try again.');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-24 pb-12" style={{ background: 'linear-gradient(135deg, #EFE9E1 0%, #E8DFD5 50%, #F5F0EA 100%)' }}>
      <div className="w-full max-w-md">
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
            <h1 className="text-2xl font-serif text-wine-900 mb-1">Create Account</h1>
            <p className="text-wine-900/60 text-sm">Join Stutel and find your perfect student home in Indore.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-4">
            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-fade-up">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Google Signup Button */}
            <div className="flex flex-col items-center">
              {isGoogleLoading ? (
                <div className="w-full h-11 bg-gold-500/5 border border-gold-500/15 rounded-xl flex items-center justify-center gap-2 text-wine-900/60 text-sm">
                  <span className="w-5 h-5 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
                  Signing up with Google...
                </div>
              ) : (
                <div className="w-full flex justify-center py-1">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="outline"
                    size="large"
                    text="signup_with"
                    width="330"
                  />
                </div>
              )}
            </div>

            {/* Divider */}
            <div className="relative flex items-center gap-4">
              <div className="flex-1 h-px bg-gold-500/15"></div>
              <span className="text-xs text-wine-900/40 font-medium tracking-wider uppercase">or</span>
              <div className="flex-1 h-px bg-gold-500/15"></div>
            </div>

            {/* Name */}
            <div className="space-y-2">
              <Label htmlFor="signup-name" className="text-wine-900/80 text-sm font-medium">Full Name</Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="signup-name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  placeholder="Arjun Mehta"
                  className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                  autoComplete="name"
                />
              </div>
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="signup-email" className="text-wine-900/80 text-sm font-medium">Email Address</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="signup-email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField('email', e.target.value)}
                  placeholder="your@email.com"
                  className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="signup-phone" className="text-wine-900/80 text-sm font-medium">Phone Number</Label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="signup-phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  placeholder="+91 98765 43210"
                  className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                  autoComplete="tel"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="signup-password" className="text-wine-900/80 text-sm font-medium">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="signup-password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={(e) => updateField('password', e.target.value)}
                  placeholder="At least 6 characters"
                  className="pl-10 pr-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                  autoComplete="new-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-wine-900/40 hover:text-wine-900/70 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div className="space-y-2">
              <Label htmlFor="signup-confirm-password" className="text-wine-900/80 text-sm font-medium">Confirm Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="signup-confirm-password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={(e) => updateField('confirmPassword', e.target.value)}
                  placeholder="Repeat your password"
                  className="pl-10 h-11 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20"
                  autoComplete="new-password"
                />
              </div>
            </div>

            {/* Landlord Toggle */}
            <div className="flex items-center space-x-2 bg-gold-500/5 p-4 rounded-xl border border-gold-500/10">
              <input 
                type="checkbox" 
                id="isLandlord" 
                className="w-4 h-4 text-gold-500 rounded border-gold-500/30 focus:ring-gold-500"
                checked={formData.isLandlord}
                onChange={(e) => updateField('isLandlord', e.target.checked as any)}
              />
              <Label htmlFor="isLandlord" className="text-sm font-medium leading-none text-wine-900 peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                I want to list properties (Sign up as Landlord)
              </Label>
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium rounded-xl transition-all duration-300 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:translate-y-[-1px] mt-2"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-wine-100/30 border-t-wine-100 rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>

            {/* Terms */}
            <p className="text-center text-wine-900/50 text-xs mt-3">
              By creating an account, you agree to our{' '}
              <button onClick={() => navigate('/terms')} className="underline underline-offset-2 hover:text-gold-500 transition-colors">Terms</button>
              {' '}and{' '}
              <button onClick={() => navigate('/privacy-policy')} className="underline underline-offset-2 hover:text-gold-500 transition-colors">Privacy Policy</button>.
            </p>
          </form>
        </div>

        {/* Footer Link */}
        <p className="text-center mt-6 text-wine-900/60 text-sm">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-gold-500 hover:text-gold-600 font-medium transition-colors underline underline-offset-4"
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}
