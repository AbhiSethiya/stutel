import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Button } from './ui/button';
import { AlertCircle, RefreshCcw, Home } from 'lucide-react';

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error?: Error;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#EFE9E1] flex flex-col items-center justify-center p-4">
          <div className="bg-white/80 p-8 rounded-2xl border border-red-500/20 max-w-lg w-full text-center shadow-lg">
            <div className="w-16 h-16 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
              <AlertCircle className="w-8 h-8" />
            </div>
            
            <h1 className="font-serif text-3xl text-wine-900 mb-4">Something went wrong</h1>
            
            <p className="text-wine-900/60 mb-8 leading-relaxed">
              We apologize, but an unexpected error has occurred. Our team has been notified and is working on a fix.
            </p>

            {import.meta.env.DEV && this.state.error && (
              <div className="bg-red-50/50 p-4 rounded-lg text-left overflow-auto mb-8 max-h-40 text-xs font-mono text-red-900 border border-red-100">
                {this.state.error.toString()}
              </div>
            )}
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => window.location.reload()}
                className="bg-gold-500 hover:bg-gold-600 text-wine-100"
              >
                <RefreshCcw className="w-4 h-4 mr-2" />
                Try Again
              </Button>
              <Button 
                onClick={() => window.location.href = '/'}
                variant="outline"
                className="border-gold-500 text-wine-900 hover:bg-gold-500/10"
              >
                <Home className="w-4 h-4 mr-2" />
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
