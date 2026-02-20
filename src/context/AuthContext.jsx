import { createContext, useContext, useState, useEffect } from 'react';

const AUTH_KEY = 'pikeswop_demo_auth';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(AUTH_KEY);
      if (stored) setUser(JSON.parse(stored));
    } catch (_) {}
  }, []);

  const login = (u) => {
    const data = u || { id: 'demo', email: 'demo@pikeswop.com' };
    setUser(data);
    try {
      localStorage.setItem(AUTH_KEY, JSON.stringify(data));
    } catch (_) {}
  };

  const logout = () => {
    setUser(null);
    try {
      localStorage.removeItem(AUTH_KEY);
    } catch (_) {}
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  return ctx || { user: null, isLoggedIn: false, login: () => {}, logout: () => {} };
}
