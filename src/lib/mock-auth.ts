/**
 * Mock Authentication System for Prototype Demo
 * Simulates login without Firebase for quick demonstration
 */

export interface MockUser {
  id: string;
  email: string;
  name: string;
  photoURL?: string;
  createdAt: Date;
}

// Demo users
const DEMO_USERS: Record<string, { password: string; user: MockUser }> = {
  'demo@roadmate.com': {
    password: 'demo123',
    user: {
      id: 'user_demo_001',
      email: 'demo@roadmate.com',
      name: 'Demo User',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Demo',
      createdAt: new Date(),
    },
  },
  'aaditya@roadmate.com': {
    password: 'password123',
    user: {
      id: 'user_aadi_001',
      email: 'aaditya@roadmate.com',
      name: 'Aaditya Hande',
      photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aaditya',
      createdAt: new Date(),
    },
  },
};

// LocalStorage keys
const AUTH_STORAGE_KEY = 'roadmate_mock_user';
const AUTH_TOKEN_KEY = 'roadmate_mock_token';

export class MockAuthService {
  private static currentUser: MockUser | null = null;

  /**
   * Initialize and check for existing session
   */
  static initialize(): MockUser | null {
    if (typeof window === 'undefined') return null;
    
    const storedUser = localStorage.getItem(AUTH_STORAGE_KEY);
    const storedToken = localStorage.getItem(AUTH_TOKEN_KEY);
    
    if (storedUser && storedToken) {
      this.currentUser = JSON.parse(storedUser);
      return this.currentUser;
    }
    
    return null;
  }

  /**
   * Sign in with email and password (mock)
   */
  static async signIn(email: string, password: string): Promise<MockUser> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    // For demo/prototype: accept any email/password
    let user: MockUser;
    
    const account = DEMO_USERS[email.toLowerCase()];
    if (account) {
      user = account.user;
    } else {
      // Create a new user on the fly for any email
      user = {
        id: `user_${Date.now()}`,
        email: email.toLowerCase(),
        name: email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1),
        photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${email}`,
        createdAt: new Date(),
      };
    }
    
    // Store in localStorage
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, `mock_token_${Date.now()}`);
    
    this.currentUser = user;
    return user;
  }

  /**
   * Sign up new user (mock)
   */
  static async signUp(email: string, password: string, name: string): Promise<MockUser> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if user already exists
    if (DEMO_USERS[email.toLowerCase()]) {
      throw new Error('Email already in use');
    }
    
    // Create new mock user
    const newUser: MockUser = {
      id: `user_${Date.now()}`,
      email: email.toLowerCase(),
      name,
      photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=${name}`,
      createdAt: new Date(),
    };
    
    // Add to demo users (in-memory only)
    DEMO_USERS[email.toLowerCase()] = {
      password,
      user: newUser,
    };
    
    // Store in localStorage
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(newUser));
    localStorage.setItem(AUTH_TOKEN_KEY, `mock_token_${Date.now()}`);
    
    this.currentUser = newUser;
    return newUser;
  }

  /**
   * Sign in with Google (mock)
   */
  static async signInWithGoogle(): Promise<MockUser> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Return demo user
    const user = DEMO_USERS['demo@roadmate.com'].user;
    
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, `mock_token_${Date.now()}`);
    
    this.currentUser = user;
    return user;
  }

  /**
   * Sign out
   */
  static async signOut(): Promise<void> {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    this.currentUser = null;
  }

  /**
   * Get current user
   */
  static getCurrentUser(): MockUser | null {
    return this.currentUser || this.initialize();
  }

  /**
   * Check if user is authenticated
   */
  static isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  /**
   * Update user profile
   */
  static async updateProfile(data: Partial<Pick<MockUser, 'name' | 'photoURL'>>): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (!this.currentUser) {
      throw new Error('No user logged in');
    }
    
    this.currentUser = {
      ...this.currentUser,
      ...data,
    };
    
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(this.currentUser));
  }

  /**
   * Reset password (mock)
   */
  static async resetPassword(email: string): Promise<void> {
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    if (!DEMO_USERS[email.toLowerCase()]) {
      throw new Error('No account found with this email');
    }
    
    // In real app, would send email. For demo, just succeed.
    console.log(`Password reset email sent to ${email}`);
  }
}

// Get demo credentials for display
export function getDemoCredentials() {
  return {
    email: 'demo@roadmate.com',
    password: 'demo123',
  };
}
