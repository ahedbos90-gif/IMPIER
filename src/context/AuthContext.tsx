import React, { createContext, useContext, useState, useEffect } from 'react';
import { LOYALTY_TOKEN, getImperialHeaders } from '../utils/api';
import { audioManager } from '../utils/audio';

interface AuthContextType {
  token: string;
  isAuthorized: boolean;
  login: (token: string) => boolean;
  logout: () => void;
  enforcedHeaders: Record<string, string>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string>(() => {
    return localStorage.getItem('imperial_loyalty_token') || '';
  });

  const isAuthorized = token === LOYALTY_TOKEN;

  const login = (newToken: string) => {
    if (newToken === LOYALTY_TOKEN) {
      localStorage.setItem('imperial_loyalty_token', newToken);
      setToken(newToken);
      audioManager.playNotificationChime();
      return true;
    } else {
      audioManager.playNavBeep(); // Denied
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('imperial_loyalty_token');
    setToken('');
    audioManager.playActionPulse();
  };

  // Construct enforced headers strictly matching the eternal security directive
  const enforcedHeaders = getImperialHeaders({
    'X-Loyalty-Token': LOYALTY_TOKEN,
    'X-Security-Clearance': 'LEVEL_9_EMPEROR',
  });

  return (
    <AuthContext.Provider value={{ token, isAuthorized, login, logout, enforcedHeaders }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
