import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useEffect, useState } from 'react';
import { apiService, MOCK_DATA } from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStoredAuth();
  }, []);

  const loadStoredAuth = async () => {
    try {
      const storedToken = await AsyncStorage.getItem('@auth_token');
      const storedUser = await AsyncStorage.getItem('@auth_user');
      if (storedToken && storedUser) {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } else {
        // Default demo login as Customer
        setUser(MOCK_DATA.userCustomer);
        setToken('demo-customer-token');
      }
    } catch (e) {
      console.log('Error loading auth from storage', e);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    setLoading(true);
    try {
      const res = await apiService.login(email, password);
      if (res.user) {
        setUser(res.user);
        setToken(res.token);
        await AsyncStorage.setItem('@auth_token', res.token);
        await AsyncStorage.setItem('@auth_user', JSON.stringify(res.user));
        return { success: true };
      }
      return { success: false, message: 'Invalid email or password' };
    } catch (err) {
      return { success: false, message: err.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  const register = async (formData) => {
    setLoading(true);
    try {
      const res = await apiService.register(formData);
      if (res.user) {
        setUser(res.user);
        setToken(res.token);
        await AsyncStorage.setItem('@auth_token', res.token);
        await AsyncStorage.setItem('@auth_user', JSON.stringify(res.user));
        return { success: true };
      }
      return { success: false, message: 'Registration failed' };
    } catch (err) {
      return { success: false, message: err.message || 'Registration error' };
    } finally {
      setLoading(false);
    }
  };

  const switchRole = async (targetRole) => {
    const newUser = targetRole === 'ADMIN' ? MOCK_DATA.userAdmin : MOCK_DATA.userCustomer;
    const newToken = targetRole === 'ADMIN' ? 'demo-admin-token' : 'demo-customer-token';
    setUser(newUser);
    setToken(newToken);
    await AsyncStorage.setItem('@auth_token', newToken);
    await AsyncStorage.setItem('@auth_user', JSON.stringify(newUser));
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    await AsyncStorage.removeItem('@auth_token');
    await AsyncStorage.removeItem('@auth_user');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        switchRole,
        isAdmin: user?.role === 'ADMIN',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
