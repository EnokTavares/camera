import React, { createContext, useContext, useState, useEffect } from 'react';

type User = {
  name: string;
  role: string;
  username: string;
};

type AppContextType = {
  theme: 'dark' | 'light';
  setTheme: (theme: 'dark' | 'light') => void;
  isSidebarCollapsed: boolean;
  setIsSidebarCollapsed: (collapsed: boolean) => void;
  isAuthenticated: boolean;
  setIsAuthenticated: (auth: boolean) => void;
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  activeAlarmsCount: number;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove('light', 'dark');
    root.classList.add(theme);
  }, [theme]);

  const activeAlarmsCount = 8; // derived from mock data

  return (
    <AppContext.Provider
      value={{
        theme,
        setTheme,
        isSidebarCollapsed,
        setIsSidebarCollapsed,
        isAuthenticated,
        setIsAuthenticated,
        currentUser,
        setCurrentUser,
        activeAlarmsCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}
