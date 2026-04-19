import { useState, useCallback, useEffect } from 'react';
import { BrowserRouter, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import { GoogleOAuthProvider } from '@react-oauth/google';
import { Navigation } from './sections/Navigation';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Hero } from './sections/Hero';
import { RoomTypes } from './sections/RoomTypes';
import { LocationsCarousel } from './sections/LocationsCarousel';
import { Museum } from './sections/Museum';
import { News } from './sections/News';
import { ContactForm } from './sections/ContactForm';
import { Footer } from './sections/Footer';
import { Preloader } from './components/Preloader';
import { ScrollToTop } from './components/ScrollToTop';
import { PropertiesPage } from './pages/PropertiesPage';
import { PropertyDetailPage } from './pages/PropertyDetailPage';
import { AboutPage } from './pages/AboutPage';
import { FAQPage } from './pages/FAQPage';
import { LandlordsPage } from './pages/LandlordsPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { TermsPage } from './pages/TermsPage';
import { LoginPage } from './pages/LoginPage';
import { SignupPage } from './pages/SignupPage';
import { RoleSelectionPage } from './pages/RoleSelectionPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { UserDashboard } from './pages/UserDashboard';
import { LandlordDashboard } from './pages/LandlordDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { BlogPage } from './pages/BlogPage';
import { BlogPostPage } from './pages/BlogPostPage';
import { AuthProvider } from './context/AuthContext';
import { SavedProvider } from './context/SavedContext';
import { Toaster } from './components/ui/sonner';
import { Analytics } from '@vercel/analytics/react';

const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID || '';

import { SEO } from './components/SEO';
import { generateOrganizationSchema } from './lib/seo-utils';

function Home({ handleSearch }: { handleSearch: (q: string) => void }) {
  return (
    <>
      <SEO 
        title="Stutel Indore | Premium Student Housing & PGs"
        description="Find verified student accommodation, hostels, and PGs in Indore. The most trusted platform for students at DAVV, SGSITS, IIT, and IIM Indore. Book your perfect stay today."
        keywords="student accommodation Indore, PG in Indore, hostels Indore, student living, Stutel Indore, student rooms near DAVV, SGSITS accommodation"
        structuredData={generateOrganizationSchema({
          name: 'Stutel Indore',
          url: 'https://stutel.vercel.app',
          logo: 'https://stutel.vercel.app/logo.png',
          sameAs: [
            'https://facebook.com/stutelindore',
            'https://instagram.com/stutelindore',
            'https://twitter.com/stutelindore'
          ]
        })}
      />
      <Hero isReady={true} onSearch={handleSearch} />
      <RoomTypes />
      <LocationsCarousel />
      <Museum />
      <News />
      <ContactForm />
    </>
  );
}

function ScrollToTopOnMount() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [pathname]);
  return null;
}

function AppContent() {
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (window.location.hostname !== 'localhost') {
      console.log('%cStutel DevTools', 'color: #D4AF37; font-weight: bold; font-size: 1.2rem;');
      console.log('Environment: Production/Vercel');
      console.log('API Endpoint:', import.meta.env.VITE_API_URL || 'NOT SET (using mock modes)');
      console.log('Google Auth ID:', import.meta.env.VITE_GOOGLE_CLIENT_ID ? 'Loaded' : 'MISSING');
    }
  }, []);

  const handleSearch = useCallback((query: string) => {
    const params = new URLSearchParams();
    if (query.trim()) {
      params.set('q', query.trim());
    }
    const searchString = params.toString();
    navigate(`/properties${searchString ? `?${searchString}` : ''}`);
  }, [navigate]);

  const isAuthPage = location.pathname === '/login' || location.pathname === '/signup' || location.pathname === '/select-role';

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <Toaster position="top-center" richColors />
      <ScrollToTopOnMount />

      <div className={`min-h-screen bg-[#EFE9E1] ${isLoading ? 'overflow-hidden max-h-screen' : ''}`}>
        {!isAuthPage && (
          <Navigation onSearch={handleSearch} />
        )}

        <main>
          <Routes>
            <Route path="/" element={<Home handleSearch={handleSearch} />} />
            <Route path="/properties" element={<PropertiesPage onSearch={handleSearch} />} />
            <Route path="/property/:id" element={<PropertyDetailPage />} />
            
            <Route path="/about" element={<AboutPage />} />
            <Route path="/faq" element={<FAQPage />} />
            <Route path="/landlords" element={<LandlordsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogPostPage />} />
            
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/select-role" element={<RoleSelectionPage />} />
            
            <Route path="/dashboard" element={<UserDashboard />} />
            <Route path="/landlord-dashboard" element={<LandlordDashboard />} />
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>

        {!isAuthPage && <Footer />}
        {!isAuthPage && <ScrollToTop />}
      </div>
    </>
  );
}

import { HelmetProvider } from 'react-helmet-async';

function App() {
  return (
    <ErrorBoundary>
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>
        <HelmetProvider>
          <SavedProvider>
        <BrowserRouter>
            <AuthProvider>
              <AppContent />
              <Analytics />
            </AuthProvider>
          </BrowserRouter>
      </SavedProvider>
        </HelmetProvider>
      </GoogleOAuthProvider>
    </ErrorBoundary>
  );
}

export default App;
