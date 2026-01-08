import { useAuth } from '@/hooks/useAuth';
import { createContext, ReactNode, useContext } from 'react';

interface AuthContextType {
  user: {
    id: string;
    name: string;
    email: string;
    role: 'user' | 'admin';
  } | null;
  loading: boolean;
  login: (token: string, userInfo: { id: string; name: string; email: string; role: 'user' | 'admin' }) => void;
  logout: () => void;
  hasRole: (requiredRole: 'user' | 'admin') => boolean;
  isAuthenticated: () => boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const auth = useAuth();

  return (
    <AuthContext.Provider value={auth}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
}; 