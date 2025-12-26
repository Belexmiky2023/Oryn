
import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import { GOOGLE_CLIENT_ID, ADMIN_EMAILS } from '../constants';
import { useData } from './DataContext';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (credentialResponse: any) => void;
  logout: () => void;
  refreshUser: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const data = useData();

  useEffect(() => {
    const savedUser = localStorage.getItem('oryn_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    setLoading(false);
  }, []);

  const login = (credentialResponse: any) => {
    const base64Url = credentialResponse.credential.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
    const jsonPayload = decodeURIComponent(atob(base64).split('').map(c => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2)).join(''));
    const payload = JSON.parse(jsonPayload);

    const newUser: User = {
      id: payload.sub,
      name: payload.name,
      email: payload.email,
      picture: payload.picture,
      isAdmin: ADMIN_EMAILS.includes(payload.email),
      hasVoted: localStorage.getItem(`voted_${payload.sub}`) === 'true',
      votedFor: localStorage.getItem(`votedFor_${payload.sub}`) || undefined,
      hasRated: localStorage.getItem(`rated_${payload.sub}`) === 'true',
    };

    setUser(newUser);
    localStorage.setItem('oryn_user', JSON.stringify(newUser));
    data.trackUser(newUser);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('oryn_user');
  };

  const refreshUser = () => {
    if (user) {
      const updatedUser = {
        ...user,
        hasVoted: localStorage.getItem(`voted_${user.id}`) === 'true',
        votedFor: localStorage.getItem(`votedFor_${user.id}`) || undefined,
        hasRated: localStorage.getItem(`rated_${user.id}`) === 'true',
      };
      setUser(updatedUser);
      localStorage.setItem('oryn_user', JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
};
