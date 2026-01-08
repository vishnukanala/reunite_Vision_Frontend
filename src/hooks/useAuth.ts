import { jwtDecode } from 'jwt-decode';
import { useEffect, useState } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface DecodedToken {
  userId: string;
  role: 'user' | 'admin';
  exp: number;
}

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decoded = jwtDecode<DecodedToken>(token);
        const currentTime = Date.now() / 1000;
        
        if (decoded.exp < currentTime) {
          // Token expired
          localStorage.removeItem('token');
          setUser(null);
        } else {
          // Token is valid, get user info from localStorage or API
          const userInfo = localStorage.getItem('userInfo');
          if (userInfo) {
            setUser(JSON.parse(userInfo));
          }
        }
      } catch (error) {
        // Invalid token
        localStorage.removeItem('token');
        localStorage.removeItem('userInfo');
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  const login = (token: string, userInfo: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('userInfo', JSON.stringify(userInfo));
    setUser(userInfo);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('userInfo');
    setUser(null);
  };

  const hasRole = (requiredRole: 'user' | 'admin') => {
    if (!user) return false;
    if (requiredRole === 'user') return true; // user can access user-level routes
    if (requiredRole === 'admin') return user.role === 'admin';
    return false;
  };

  const isAuthenticated = () => {
    return user !== null;
  };

  return {
    user,
    loading,
    login,
    logout,
    hasRole,
    isAuthenticated,
  };
}; 