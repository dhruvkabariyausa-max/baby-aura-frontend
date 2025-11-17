import { createContext, useContext, useState, useCallback, useEffect, ReactNode } from 'react';
import { api } from '../services/api';
import { authPopup, type OAuthProvider } from '../services/authPopup';
import type { User } from '../types/api';

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (provider: OAuthProvider) => Promise<void>;
  logout: () => Promise<void>;
  checkSession: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const checkSession = useCallback(async () => {
    try {
      const response = await api.checkSession();
      if (response.ok && response.user) {
        setUser(response.user);
      } else {
        setUser(null);
      }
    } catch (error) {
      console.error('Session check failed:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    let timeoutId: NodeJS.Timeout;

    const initSession = async () => {
      try {
        // Set a timeout to ensure loading state is cleared even if API hangs
        timeoutId = setTimeout(() => {
          if (mounted) {
            console.warn('Session check timeout - clearing loading state');
            setIsLoading(false);
            setUser(null);
          }
        }, 15000); // 15 second fallback timeout

        const response = await api.checkSession();
        clearTimeout(timeoutId);

        if (mounted) {
          if (response.ok && response.user) {
            setUser(response.user);
          } else {
            setUser(null);
          }
        }
      } catch (error) {
        clearTimeout(timeoutId);
        console.error('Session check failed:', error);
        if (mounted) {
          setUser(null);
        }
      } finally {
        clearTimeout(timeoutId);
        if (mounted) {
          setIsLoading(false);
        }
      }
    };

    initSession();

    return () => {
      mounted = false;
      clearTimeout(timeoutId);
    };
  }, []);

  const login = useCallback(async (provider: OAuthProvider) => {
    setIsLoading(true);
    try {
      const result = await authPopup.openAuthPopup(provider);
      console.log('Login: Popup resolved with result:', result);
      if (result.success) {
        // Retry session check - cookies might need a moment to be set
        let attempts = 0;
        const maxAttempts = 5;
        let sessionValid = false;

        while (attempts < maxAttempts && !sessionValid) {
          await new Promise(resolve => setTimeout(resolve, 300));
          attempts++;
          console.log(`Login: Checking session (attempt ${attempts}/${maxAttempts})...`);

          try {
            const response = await api.checkSession();
            console.log('Login: Session check response:', response);

            if (response.ok && response.user) {
              setUser(response.user);
              console.log('Login: User set to:', response.user);
              sessionValid = true;
              break;
            } else {
              console.log(`Login: Session check failed (attempt ${attempts}):`, response.error);
            }
          } catch (error) {
            console.error(`Login: Session check error (attempt ${attempts}):`, error);
          }
        }

        if (!sessionValid) {
          console.error('Login: Failed to get session after', maxAttempts, 'attempts');
          // Still set loading to false so user can try again
          setUser(null);
        }
      }
    } catch (error) {
      console.error('Login failed:', error);
      setUser(null);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    setIsLoading(true);
    try {
      // Clear user state - backend will handle session cookie expiration
      setUser(null);
      window.location.href = '/';
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoading(false);
    }
  }, []);

  return (
    <AuthContext.Provider value={{ user, isLoading, isAuthenticated: !!user, login, logout, checkSession }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
