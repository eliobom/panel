import React, { createContext, useContext, useEffect, useState } from 'react';
import { User } from '../types';
import { authService } from '../services/supabase';
import AsyncStorage from '@react-native-async-storage/async-storage';

interface AuthContextType {
  user: User | null;
  userType: 'admin' | 'technician' | 'general' | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: any }>;
  signOut: () => Promise<void>;
  refreshUser: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [userType, setUserType] = useState<'admin' | 'technician' | 'general' | null>(null);
  const [loading, setLoading] = useState(true);

  const loadUser = async () => {
    try {
      const currentUser = await authService.getCurrentUser();
      if (currentUser) {
        const { data: userData } = await authService.getUserType(currentUser.id);
        
        const userObj: User = {
          id: currentUser.id,
          email: currentUser.email || '',
          name: currentUser.user_metadata?.name || 'Usuario',
          userType: (userData?.user_type || 'general') as 'admin' | 'technician' | 'general',
          clientId: userData?.client_id,
          profileImage: (currentUser.user_metadata as any)?.profile_image,
          phone: (currentUser.user_metadata as any)?.phone,
        };

        setUser(userObj);
        setUserType((userData?.user_type || 'general') as 'admin' | 'technician' | 'general');
        
        // Store user data in AsyncStorage
        await AsyncStorage.setItem('user', JSON.stringify(userObj));
        await AsyncStorage.setItem('userType', userData?.user_type || 'general');
      }
    } catch (error) {
      console.error('Error loading user:', error);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (email: string, password: string) => {
    const { data, error } = await authService.signIn(email, password);
    
    if (!error && data.user) {
      // Extraer el tipo de usuario del metadata
      const userType = data.user.user_metadata?.user_type || 'general';
      
      const userObj: User = {
        id: data.user.id,
        email: data.user.email || '',
        name: data.user.user_metadata?.name || email.split('@')[0] || 'Usuario',
        userType: userType as 'admin' | 'technician' | 'general',
        clientId: (data.user.user_metadata as any)?.client_id,
        profileImage: (data.user.user_metadata as any)?.profile_image,
        phone: (data.user.user_metadata as any)?.phone,
      };

      setUser(userObj);
      setUserType(userType);
      
      // Store user data in AsyncStorage
      await AsyncStorage.setItem('user', JSON.stringify(userObj));
      await AsyncStorage.setItem('userType', userType);
    }
    
    return { error };
  };

  const signOut = async () => {
    await authService.signOut();
    setUser(null);
    setUserType(null);
    await AsyncStorage.removeItem('user');
    await AsyncStorage.removeItem('userType');
  };

  const refreshUser = async () => {
    await loadUser();
  };

  useEffect(() => {
    // Try to load user from AsyncStorage on app start
    const loadStoredUser = async () => {
      try {
        const storedUser = await AsyncStorage.getItem('user');
        const storedUserType = await AsyncStorage.getItem('userType');
        
        if (storedUser && storedUserType) {
          const userObj = JSON.parse(storedUser);
          setUser(userObj);
          setUserType(storedUserType as 'admin' | 'technician' | 'general');
        }
      } catch (error) {
        console.error('Error loading stored user:', error);
      } finally {
        setLoading(false);
      }
    };

    loadStoredUser();
    loadUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        userType,
        loading,
        signIn,
        signOut,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
