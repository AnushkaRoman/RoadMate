'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  ReactNode,
} from 'react';
import { useRouter } from 'next/navigation';
import { MockAuthService, type MockUser } from '@/lib/mock-auth';

export type UserProfile = {
  uid: string;
  email: string | null;
  displayName: string | null;
  photoURL: string | null;
  phoneNumber?: string | null;
  createdAt?: any;
  updatedAt?: any;
  preferences?: {
    notifications: boolean;
    theme: 'light' | 'dark' | 'system';
  };
};

type AuthContextType = {
  user: MockUser | null;
  userProfile: UserProfile | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string, displayName: string) => Promise<void>;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<void>;
  updateUserProfile: (data: Partial<UserProfile>) => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<MockUser | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Initialize mock auth
    const currentUser = MockAuthService.initialize();
    setUser(currentUser);
    
    if (currentUser) {
      // Create profile from mock user
      setUserProfile({
        uid: currentUser.id,
        email: currentUser.email,
        displayName: currentUser.name,
        photoURL: currentUser.photoURL || null,
        createdAt: currentUser.createdAt,
        preferences: {
          notifications: true,
          theme: 'system',
        },
      });
    }
    
    setLoading(false);
  }, []);

  const signIn = async (email: string, password: string) => {
    try {
      const mockUser = await MockAuthService.signIn(email, password);
      setUser(mockUser);
      setUserProfile({
        uid: mockUser.id,
        email: mockUser.email,
        displayName: mockUser.name,
        photoURL: mockUser.photoURL || null,
        createdAt: mockUser.createdAt,
        preferences: {
          notifications: true,
          theme: 'system',
        },
      });
    } catch (error: any) {
      console.error('Sign in error:', error);
      throw new Error(error.message || 'Failed to sign in');
    }
  };

  const signUp = async (email: string, password: string, displayName: string) => {
    try {
      const mockUser = await MockAuthService.signUp(email, password, displayName);
      setUser(mockUser);
      setUserProfile({
        uid: mockUser.id,
        email: mockUser.email,
        displayName: mockUser.name,
        photoURL: mockUser.photoURL || null,
        createdAt: mockUser.createdAt,
        preferences: {
          notifications: true,
          theme: 'system',
        },
      });
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Sign up error:', error);
      throw new Error(error.message || 'Failed to create account');
    }
  };

  const signInWithGoogle = async () => {
    try {
      const mockUser = await MockAuthService.signInWithGoogle();
      setUser(mockUser);
      setUserProfile({
        uid: mockUser.id,
        email: mockUser.email,
        displayName: mockUser.name,
        photoURL: mockUser.photoURL || null,
        createdAt: mockUser.createdAt,
        preferences: {
          notifications: true,
          theme: 'system',
        },
      });
      router.push('/dashboard');
    } catch (error: any) {
      console.error('Google sign in error:', error);
      throw new Error(error.message || 'Failed to sign in with Google');
    }
  };

  const signOut = async () => {
    try {
      await MockAuthService.signOut();
      setUser(null);
      setUserProfile(null);
      router.push('/login');
    } catch (error: any) {
      console.error('Sign out error:', error);
      throw new Error(error.message || 'Failed to sign out');
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await MockAuthService.resetPassword(email);
    } catch (error: any) {
      console.error('Password reset error:', error);
      throw new Error(error.message || 'Failed to send password reset email');
    }
  };

  const updateUserProfile = async (data: Partial<UserProfile>) => {
    if (!user) throw new Error('No user logged in');
    
    try {
      await MockAuthService.updateProfile({
        name: data.displayName || undefined,
        photoURL: data.photoURL || undefined,
      });
      
      // Update local state
      setUserProfile((prev) => (prev ? { ...prev, ...data } : null));
    } catch (error: any) {
      console.error('Update profile error:', error);
      throw new Error(error.message || 'Failed to update profile');
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        signIn,
        signUp,
        signInWithGoogle,
        signOut,
        resetPassword,
        updateUserProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
