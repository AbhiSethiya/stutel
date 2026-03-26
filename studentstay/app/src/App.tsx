import { useState, useCallback, useEffect } from 'react';
import { Navigation } from './sections/Navigation';
import { Hero } from './sections/Hero';
import { WineShowcase } from './sections/WineShowcase';
import { WineryCarousel } from './sections/WineryCarousel';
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
import { Toaster } from './components/ui/sonner';

export type Page = 
  | 'home' 
  | 'properties' 
  | 'property-detail' 
  | 'cities' 
  | 'how-it-works' 
  | 'reviews' 
  | 'contact'
  | 'about'
  | 'faq'
  | 'landlords'
  | 'privacy-policy'
  | 'terms';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedPropertyId, setSelectedPropertyId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const handlePreloaderComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const navigateTo = useCallback((page: Page, propertyId?: string) => {
    setCurrentPage(page);
    if (propertyId) {
      setSelectedPropertyId(propertyId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSearch = useCallback((query: string) => {
    setSearchQuery(query);
    setCurrentPage('properties');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Handle browser back button
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPage('home');
      setSelectedPropertyId(null);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'properties':
        return (
          <PropertiesPage 
            onPropertyClick={(id) => navigateTo('property-detail', id)} 
            searchQuery={searchQuery}
            onSearch={handleSearch}
          />
        );
      case 'property-detail':
        return selectedPropertyId ? (
          <PropertyDetailPage 
            propertyId={selectedPropertyId} 
            onBack={() => navigateTo('properties')}
            onBook={() => navigateTo('contact')}
          />
        ) : (
          <PropertiesPage 
            onPropertyClick={(id) => navigateTo('property-detail', id)} 
            searchQuery={searchQuery}
            onSearch={handleSearch}
          />
        );
      case 'about':
        return <AboutPage onNavigate={navigateTo} />;
      case 'faq':
        return <FAQPage onNavigate={navigateTo} />;
      case 'landlords':
        return <LandlordsPage onNavigate={navigateTo} />;
      case 'privacy-policy':
        return <PrivacyPolicyPage onNavigate={navigateTo} />;
      case 'terms':
        return <TermsPage onNavigate={navigateTo} />;
      case 'home':
      default:
        return (
          <>
            <Hero isReady={!isLoading} onSearch={handleSearch} />
            <WineShowcase onExplore={() => navigateTo('properties')} />
            <WineryCarousel onViewProperties={() => navigateTo('properties')} />
            <Museum onStartSearch={() => navigateTo('properties')} />
            <News />
            <ContactForm />
          </>
        );
    }
  };

  const isHomePage = currentPage === 'home';

  return (
    <>
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      <Toaster position="top-center" richColors />

      <div className={`min-h-screen bg-[#EFE9E1] ${isLoading ? 'overflow-hidden max-h-screen' : ''}`}>
        <Navigation 
          currentPage={currentPage} 
          onNavigate={navigateTo}
          onSearch={handleSearch}
        />

        <main>
          {renderPage()}
        </main>

        {isHomePage && <Footer onNavigate={navigateTo} />}
        {!isHomePage && (
          <Footer onNavigate={navigateTo} />
        )}
        <ScrollToTop />
      </div>
    </>
  );
}

export default App;
