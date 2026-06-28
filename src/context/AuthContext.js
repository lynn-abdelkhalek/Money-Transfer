import React, { createContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [initializing, setInitializing] = useState(true);

  const updateUser = async (newUser) => {
  setUser(newUser);

  if (newUser?.email) {
    const key = `mm_user:${newUser.email.toLowerCase()}`;
    await AsyncStorage.setItem(key, JSON.stringify(newUser));
    await AsyncStorage.setItem('mm_last_user', newUser.email.toLowerCase());
  }
};



  // Restore last logged-in user
  useEffect(() => {
    (async () => {
      try {
        const rawEmail = await AsyncStorage.getItem('mm_last_user');
        if (rawEmail) {
          const data = await AsyncStorage.getItem(`mm_user:${rawEmail}`);
          if (data) setUser(JSON.parse(data));
        }
      } finally {
        setInitializing(false);
      }
    })();
  }, []);

  const signup = async ({ name, email, password }) => {
  const key = `mm_user:${email.toLowerCase()}`;
  const exists = await AsyncStorage.getItem(key);
  if (exists) return { ok: false, message: 'Email already exists' };

  const data = { name, email, password };
  await AsyncStorage.setItem(key, JSON.stringify(data));
  await AsyncStorage.setItem('mm_last_user', email.toLowerCase());
  
  // Store full user object
  setUser(data); 
  return { ok: true };
};


  const login = async (email, password) => {
  const key = `mm_user:${email.toLowerCase()}`;
  const raw = await AsyncStorage.getItem(key);
  if (!raw) return { ok: false, message: 'User not found' };

  const saved = JSON.parse(raw);
  if (saved.password !== password) return { ok: false, message: 'Invalid password' };

  setUser(saved); // set full user object
  await AsyncStorage.setItem('mm_last_user', saved.email.toLowerCase());
  return { ok: true };
};

  const logout = async () => {
    setUser(null);
    await AsyncStorage.removeItem('mm_last_user');
  };

  return (
  <AuthContext.Provider value={{ user, setUser: updateUser, initializing, signup, login, logout }}>
    {children}
  </AuthContext.Provider>
);
}
