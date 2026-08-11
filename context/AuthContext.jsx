'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { useRouter } from 'next/navigation';

const AuthContext = createContext({
  user: null,
  loading: true,
  login: async () => {},
  register: async () => {},
  logout: () => {},
});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const storedToken = localStorage.getItem('garasi_token');
      if (!storedToken) {
        setUser(null);
        setLoading(false);
        return;
      }

      const res = await axios.get('/api/auth/me', {
        headers: { Authorization: `Bearer ${storedToken}` },
      });

      if (res.data.success) {
        setUser(res.data.user);
      } else {
        localStorage.removeItem('garasi_token');
        setUser(null);
      }
    } catch (err) {
      localStorage.removeItem('garasi_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const login = async (email, password) => {
    try {
      const res = await axios.post('/api/auth/login', { email, password });
      if (res.data.success) {
        localStorage.setItem('garasi_token', res.data.token);
        setUser(res.data.user);
        toast.success(`Selamat datang kembali, ${res.data.user.name}!`);

        if (res.data.user.role === 'ADMIN') {
          router.push('/admin/dashboard');
        } else {
          router.push('/customer/dashboard');
        }
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal login. Cek email & password!';
      toast.error(msg);
      return { success: false, message: msg };
    }
  };

  const register = async (name, email, password, phone) => {
    try {
      const res = await axios.post('/api/auth/register', { name, email, password, phone });
      if (res.data.success) {
        localStorage.setItem('garasi_token', res.data.token);
        setUser(res.data.user);
        toast.success('Pendaftaran berhasil!');
        router.push('/customer/dashboard');
        return { success: true };
      }
    } catch (err) {
      const msg = err.response?.data?.message || 'Gagal mendaftar!';
      toast.error(msg);
      return { success: false, message: msg };
    }
  };

  const logout = () => {
    localStorage.removeItem('garasi_token');
    setUser(null);
    toast.success('Anda telah keluar.');
    router.push('/login');
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
