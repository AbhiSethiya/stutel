import { useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { GoogleLogin } from '@react-oauth/google';
import { Building2, Mail, Lock, Eye, EyeOff, ArrowRight, AlertCircle } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';


export function LoginPage() {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !password) {
      setError('Please fill in all fields.');
      return;
    }

    setIsSubmitting(true);
    const result = await login(email, password);
    setIsSubmitting(false);

    if (result.success) {
      navigate('/');
    } else {
      setError(result.error || 'Login failed');
    }
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    setError('');
    setIsGoogleLoading(true);

    const credential = credentialResponse.credential;
    if (!credential) {
      setError('Google login failed. No credential received.');
      setIsGoogleLoading(false);
      return;
    }

    const result = await loginWithGoogle(credential);
    setIsGoogleLoading(false);

    if (result.success) {
      if (result.isNewUser && result.googleProfile) {
        // Redirect to role selection for new users
        navigate('/select-role', {
          state: { credential, googleProfile: result.googleProfile },
        });
      } else {
        navigate('/');
      }
    } else {
      setError(result.error || 'Google login failed');
    }
  };

  const handleGoogleError = () => {
    setError('Google login failed. Please try again.');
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
            <h1 className="text-2xl font-serif text-wine-900 mb-1">Welcome Back</h1>
            <p className="text-wine-900/60 text-sm">Sign in to continue your search for the perfect student home.</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="px-8 pb-8 space-y-5">
            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 px-4 py-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm animate-fade-up">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{error}</span>
              </div>
            )}

            {/* Google Login Button */}
            <div className="flex flex-col items-center">
              {isGoogleLoading ? (
                <div className="w-full h-11 bg-gold-500/5 border border-gold-500/15 rounded-xl flex items-center justify-center gap-2 text-wine-900/60 text-sm">
                  <span className="w-5 h-5 border-2 border-gold-500/30 border-t-gold-500 rounded-full animate-spin" />
                  Signing in with Google...
                </div>
              ) : (
                <div className="w-full flex justify-center py-1">
                  <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    theme="outline"
                    size="large"
                    text="signin_with"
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

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="login-email" className="text-wine-900/80 text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="login-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="pl-10 h-12 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20 transition-all"
                  autoComplete="email"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="login-password" className="text-wine-900/80 text-sm font-medium">
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-wine-900/40" />
                <Input
                  id="login-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 h-12 bg-gold-500/5 border-gold-500/15 text-wine-900 placeholder:text-wine-900/30 rounded-xl focus:border-gold-500 focus:ring-gold-500/20 transition-all"
                  autoComplete="current-password"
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

            {/* Submit */}
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 bg-gold-500 hover:bg-gold-600 text-wine-100 font-medium rounded-xl transition-all duration-300 shadow-lg shadow-gold-500/20 hover:shadow-gold-500/30 hover:translate-y-[-1px]"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="w-5 h-5 border-2 border-wine-100/30 border-t-wine-100 rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </Button>
          </form>
        </div>

        {/* Footer Link */}
        <p className="text-center mt-6 text-wine-900/60 text-sm">
          Don't have an account?{' '}
          <button
            onClick={() => navigate('/signup')}
            className="text-gold-500 hover:text-gold-600 font-medium transition-colors underline underline-offset-4"
          >
            Create one
          </button>
        </p>
      </div>
    </div>
  );
}
