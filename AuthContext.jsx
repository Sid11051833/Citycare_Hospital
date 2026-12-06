import { createContext, useContext, useState } from 'react';
import { getAll, add, getSession, setSession } from '../utils/db.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(getSession());

  const login = ({ email, password }) => {
    const u = getAll('users').find((x) => x.email.toLowerCase() === email.toLowerCase() && x.password === password);
    if (!u) return 'Invalid email or password';
    setSession(u.id); setUser(u); return null;
  };
  const register = (data) => {
    if (getAll('users').some((x) => x.email.toLowerCase() === data.email.toLowerCase())) return 'Email already registered';
    const u = add('users', { ...data, role: 'patient' });
    setSession(u.id); setUser(u); return null;
  };
  const logout = () => { setSession(null); setUser(null); };

  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
}
