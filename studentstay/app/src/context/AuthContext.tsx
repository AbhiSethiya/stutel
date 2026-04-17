import { createContext, useContext, useState, useEffect, useCallback, type ReactNode } from 'react';

const RAW_API_URL = import.meta.env.VITE_API_URL || '';
// Smart detection: if we're on a production domain but the API is localhost, it's a config error
const isProduction = window.location.hostname !== 'localhost' && !window.location.hostname.includes('127.0.0.1');
const API_URL = (isProduction && RAW_API_URL.includes('localhost')) ? '' : RAW_API_URL;

interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  role: string;
  avatar?: string;
}

interface GoogleProfile {
  email: string;
  name: string;
  avatar: string;
  googleId: string;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signup: (name: string, email: string, phone: string, password: string, isLandlord?: boolean) => Promise<{ success: boolean; error?: string }>;
  loginWithGoogle: (credential: string) => Promise<{ success: boolean; isNewUser?: boolean; googleProfile?: GoogleProfile; error?: string }>;
  completeGoogleSignup: (credential: string, role: string, phone: string) => Promise<{ success: boolean; error?: string }>;
  updateProfile: (data: { phone?: string; name?: string }) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function useAuth(): AuthContextType {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(() => {
    return localStorage.getItem('stutel_token');
  });
  const [isLoading, setIsLoading] = useState(true);

  // Check stored token on mount
  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('stutel_token');
      if (!storedToken) {
        setIsLoading(false);
        return;
      }

      try {
        const res = await fetch(`${API_URL}/api/auth/me`, {
          headers: { Authorization: `Bearer ${storedToken}` },
        });

        if (res.ok) {
          const data = await res.json();
          setUser(data.user);
          setToken(storedToken);
        } else {
          // Token expired or invalid
          localStorage.removeItem('stutel_token');
          setToken(null);
          setUser(null);
        }
      } catch {
        // Server not available, keep token for later
        console.warn('Auth check failed — server may be offline');
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    try {
      if (!API_URL && window.location.hostname !== 'localhost') {
        // Mock login for static deployments
        const mockUser = { id: 1, name: 'Guest User', email, phone: '000', role: email.includes('admin') ? 'admin' : 'student' };
        setUser(mockUser);
        setToken('mock-token');
        return { success: true };
      }

      const res = await fetch(`${API_URL}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        return { success: false, error: 'Cannot connect to authentication server.' };
      }

      if (res.ok) {
        localStorage.setItem('stutel_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Login failed' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const signup = useCallback(async (name: string, email: string, phone: string, password: string, isLandlord: boolean = false) => {
    try {
      if (!API_URL && window.location.hostname !== 'localhost') {
        // Mock signup for static deployments
        const mockUser = { id: Date.now(), name, email, phone, role: isLandlord ? 'landlord' : 'student' };
        setUser(mockUser);
        setToken('mock-token');
        return { success: true };
      }

      const res = await fetch(`${API_URL}/api/auth/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, phone, password, isLandlord }),
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        return { success: false, error: 'Cannot connect to authentication server.' };
      }

      if (res.ok) {
        localStorage.setItem('stutel_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Signup failed' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const loginWithGoogle = useCallback(async (credential: string) => {
    try {
      if (!API_URL && window.location.hostname !== 'localhost') {
        // Mock Google login for static deployments
        const mockUser = { id: Date.now(), name: 'Google User', email: 'google@test.com', phone: '', role: 'student' };
        setUser(mockUser);
        setToken('mock-token');
        return { success: true };
      }

      const res = await fetch(`${API_URL}/api/auth/google`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential }),
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        if (isProduction && RAW_API_URL.includes('localhost')) {
          return { 
            success: false, 
            error: `Configuration Error: VITE_API_URL is set to "${RAW_API_URL}" but the app is on Vercel. You must set VITE_API_URL to your Render URL in Vercel settings.` 
          };
        }
        return { 
          success: false, 
          error: `Network Error: Cannot reach authentication server at "${API_URL || 'undefined'}". Please check your VITE_API_URL and ensure your backend is running.` 
        };
      }

      if (!res.ok) {
        return { success: false, error: data.error || 'Google login failed' };
      }

      if (data.isNewUser) {
        // New user needs role selection
        return { success: true, isNewUser: true, googleProfile: data.googleProfile };
      } else {
        // Existing user — log them in
        localStorage.setItem('stutel_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return { success: true, isNewUser: false };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const completeGoogleSignup = useCallback(async (credential: string, role: string, phone: string) => {
    try {
      const res = await fetch(`${API_URL}/api/auth/google/complete`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ credential, role, phone }),
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        return { success: false, error: 'Cannot connect to authentication server.' };
      }

      if (res.ok) {
        localStorage.setItem('stutel_token', data.token);
        setToken(data.token);
        setUser(data.user);
        return { success: true };
      } else {
        return { success: false, error: data.error || 'Signup failed' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const updateProfile = useCallback(async (data: { phone?: string; name?: string }) => {
    try {
      const currentToken = localStorage.getItem('stutel_token');
      if (!currentToken) {
        return { success: false, error: 'Not authenticated.' };
      }

      const res = await fetch(`${API_URL}/api/auth/profile`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${currentToken}`,
        },
        body: JSON.stringify(data),
      });

      let result;
      try {
        result = await res.json();
      } catch (e) {
        return { success: false, error: 'Cannot connect to server.' };
      }

      if (res.ok) {
        setUser(result.user);
        return { success: true };
      } else {
        return { success: false, error: result.error || 'Update failed' };
      }
    } catch {
      return { success: false, error: 'Network error. Please try again.' };
    }
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('stutel_token');
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: !!user,
        isLoading,
        login,
        signup,
        loginWithGoogle,
        completeGoogleSignup,
        updateProfile,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
