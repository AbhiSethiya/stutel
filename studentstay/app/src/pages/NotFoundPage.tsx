import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Home, ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
      <div className="mb-6 relative">
        <h1 className="text-9xl font-serif text-gold-500/20">404</h1>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl font-serif text-wine-900">Page Not Found</span>
        </div>
      </div>
      
      <p className="text-wine-900/60 max-w-md mx-auto mb-8 text-lg">
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <Button 
          onClick={() => navigate(-1)} 
          variant="outline" 
          className="border-gold-500 text-wine-900 hover:bg-gold-500/10 h-12 px-6"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Go Back
        </Button>
        <Button 
          onClick={() => navigate('/')} 
          className="bg-gold-500 hover:bg-gold-600 text-wine-100 h-12 px-6"
        >
          <Home className="w-5 h-5 mr-2" />
          Back to Home
        </Button>
      </div>
    </div>
  );
}
