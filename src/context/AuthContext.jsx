import React, { createContext, useContext, useState, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
import { STORAGE_KEYS, TOAST_MESSAGES } from '../utils/constants';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  //  const navigate = useNavigate();


  useEffect(() => {
    const initializeAuth = () => {
      try {
        const token = localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
        const userData = localStorage.getItem('user_data');
        
        if (token && userData) {
          setUser(JSON.parse(userData));
        }
      } catch (error) {
        console.error('Error initializing auth:', error);
        localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
        localStorage.removeItem('user_data');
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();
  }, []);

  const login = async (email, password) => {
    try {
      // Simulate API call - in real app, this would be an actual API request
      const mockUsers = [
        { id: 1, email: 'user@example.com', password: 'password123', name: 'John Doe' },
        { id: 2, email: 'demo@demo.com', password: 'demo123', name: 'Demo User' }
      ];

      const user = mockUsers.find(u => u.email === email && u.password === password);
      
      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Remove password from user object before storing
      const { password: _, ...userWithoutPassword } = user;
      
      // Simulate JWT token
      const mockToken = btoa(JSON.stringify({ userId: user.id, email: user.email }));
      
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, mockToken);
      localStorage.setItem('user_data', JSON.stringify(userWithoutPassword));
      
      setUser(userWithoutPassword);
      
      toast.success(TOAST_MESSAGES.LOGIN_SUCCESS);
      // navigate(ROUTES.HOME);
      
      return { success: true };
    } catch (error) {
      toast.error(TOAST_MESSAGES.LOGIN_ERROR);
      return { success: false, error: error.message };
    }
  };

  const signup = async (userData) => {
    try {
      // Simulate API call
      const { password, confirmPassword, ...userInfo } = userData;
      
      if (password !== confirmPassword) {
        throw new Error('Passwords do not match');
      }

      // Simulate creating new user
      const newUser = {
        id: Date.now(),
        ...userInfo,
        createdAt: new Date().toISOString()
      };

      const mockToken = btoa(JSON.stringify({ userId: newUser.id, email: newUser.email }));
      
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, mockToken);
      localStorage.setItem('user_data', JSON.stringify(newUser));
      
      setUser(newUser);
      
      toast.success(TOAST_MESSAGES.SIGNUP_SUCCESS);
      // navigate(ROUTES.HOME);
      
      return { success: true };
    } catch (error) {
      toast.error(TOAST_MESSAGES.SIGNUP_ERROR);
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem('user_data');
    setUser(null);
    // navigate(ROUTES.HOME);
    toast.success('Logged out successfully');
  };

  const value = {
    user,
    loading,
    login,
    signup,
    logout,
    isAuthenticated: !!user
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};