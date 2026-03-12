import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authService, LoginCredentials } from '../services/authService';

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('auth_token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (token) {
        try {
          // In a real app with a backend, we would fetch the user profile here:
          // const userData = await authService.getCurrentUser();
          // setUser(userData);
          
          // For the frontend preview, we mock the user if a token exists
          setUser({ 
            id: '1', 
            name: 'Alex Doe', 
            email: 'alex@example.com', 
            role: 'user' 
          });
        } catch (error) {
          console.error("Failed to fetch user profile", error);
          logout();
        }
      }
      setIsLoading(false);
    };

    initAuth();
  }, [token]);

  const login = async (credentials: LoginCredentials) => {
    try {
      // In a real app: 
      // const data = await authService.login(credentials);
      // const { token, user } = data;

      // Mocking the API call for the preview environment
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (credentials.email !== 'demo@bankapp.com' || credentials.password !== 'Demo123!') {
        throw new Error('Invalid credentials. Please use demo@bankapp.com and Demo123!');
      }

      const mockToken = 'mock_jwt_token_' + Math.random().toString(36).substr(2);
      const mockUser: User = { 
        id: '1', 
        name: 'Alex Doe', 
        email: credentials.email, 
        role: credentials.email.includes('admin') ? 'admin' : 'user' 
      };
      
      localStorage.setItem('auth_token', mockToken);
      setToken(mockToken);
      setUser(mockUser);
    } catch (error) {
      throw error;
    }
  };

  const logout = () => {
    // In a real app, you might also call authService.logout() here
    localStorage.removeItem('auth_token');
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!token, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
