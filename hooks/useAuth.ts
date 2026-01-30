import { useState } from 'react';

export const useAuth = () => {
  const [user, setUser] = useState<string | null>(null);

  const login = (email: string, password: string) => {
    if (email && password) {
      setUser(email);
      return true;
    }
    return false;
  };
  const logout = () => setUser(null);

  return { user, login, logout };
};