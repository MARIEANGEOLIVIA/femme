import { createContext, useContext } from 'react';

export const AuthContext = createContext(null);

// { status: 'loading' | 'in' | 'out' | 'error', user, login, signup, logout, retry, setUser }
export const useAuth = () => useContext(AuthContext);
