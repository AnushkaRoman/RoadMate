'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export type PlanType = 'free' | 'individual' | 'family' | 'yearly';

export interface SubscriptionPlan {
  id: PlanType;
  name: string;
  price: number;
  period: 'month' | 'year';
  features: string[];
  vehicleLimit?: number;
  userLimit: number;
}

export interface SubscriptionContextType {
  currentPlan: PlanType;
  planDetails: SubscriptionPlan | null;
  isActive: boolean;
  expiryDate: Date | null;
  upgradePlan: (planId: PlanType) => Promise<void>;
  downgradePlan: (planId: PlanType) => Promise<void>;
  cancelSubscription: () => Promise<void>;
  isLoading: boolean;
}

const plans: Record<PlanType, SubscriptionPlan> = {
  free: {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'month',
    userLimit: 1,
    vehicleLimit: 2,
    features: [
      '1 User Account',
      'Up to 2 Vehicles',
      'Basic Logbook',
      'Basic Reminders',
    ],
  },
  individual: {
    id: 'individual',
    name: 'Individual',
    price: 99,
    period: 'month',
    userLimit: 1,
    features: [
      '1 User Account',
      'Unlimited Vehicles',
      'Digital Logbook',
      'Smart Reminders',
      'AI Fuel/Charge Locator',
      'SOS Assistance',
      'Basic Support',
    ],
  },
  family: {
    id: 'family',
    name: 'Family Plan',
    price: 149,
    period: 'month',
    userLimit: 2,
    features: [
      '2 User Accounts',
      'Unlimited Vehicles',
      'Digital Logbook',
      'Smart Reminders',
      'AI Fuel/Charge Locator',
      'Priority SOS',
      'Shared Expense Tracking',
      'Priority Support',
    ],
  },
  yearly: {
    id: 'yearly',
    name: 'Yearly Subscription',
    price: 999,
    period: 'year',
    userLimit: 1,
    features: [
      '1 User Account',
      'Unlimited Vehicles',
      'All Premium Features',
      'Advanced Analytics',
      'Priority Support 24/7',
      'Exclusive Vendor Discounts',
      'Early Access to Features',
      'No Price Hikes for 1 Year',
    ],
  },
};

const SubscriptionContext = createContext<SubscriptionContextType | undefined>(undefined);

const STORAGE_KEY = 'roadmate_subscription';

export function SubscriptionProvider({ children }: { children: React.ReactNode }) {
  const [currentPlan, setCurrentPlan] = useState<PlanType>('free');
  const [expiryDate, setExpiryDate] = useState<Date | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load subscription from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const data = JSON.parse(stored);
        setCurrentPlan(data.plan || 'free');
        setExpiryDate(data.expiryDate ? new Date(data.expiryDate) : null);
      } catch (e) {
        console.error('Failed to load subscription:', e);
      }
    }
  }, []);

  // Save subscription to localStorage whenever it changes
  const saveSubscription = (plan: PlanType, expiry: Date | null) => {
    const data = {
      plan,
      expiryDate: expiry?.toISOString(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  };

  const upgradePlan = async (planId: PlanType) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newExpiryDate = new Date();
      if (planId === 'yearly') {
        newExpiryDate.setFullYear(newExpiryDate.getFullYear() + 1);
      } else {
        newExpiryDate.setMonth(newExpiryDate.getMonth() + 1);
      }
      
      setCurrentPlan(planId);
      setExpiryDate(newExpiryDate);
      saveSubscription(planId, newExpiryDate);
    } finally {
      setIsLoading(false);
    }
  };

  const downgradePlan = async (planId: PlanType) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentPlan(planId);
      if (planId === 'free') {
        setExpiryDate(null);
        saveSubscription('free', null);
      } else {
        const newExpiryDate = new Date();
        if (planId === 'yearly') {
          newExpiryDate.setFullYear(newExpiryDate.getFullYear() + 1);
        } else {
          newExpiryDate.setMonth(newExpiryDate.getMonth() + 1);
        }
        setExpiryDate(newExpiryDate);
        saveSubscription(planId, newExpiryDate);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const cancelSubscription = async () => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setCurrentPlan('free');
      setExpiryDate(null);
      saveSubscription('free', null);
    } finally {
      setIsLoading(false);
    }
  };

  const planDetails = plans[currentPlan];
  const isActive = currentPlan !== 'free' && (!expiryDate || expiryDate > new Date());

  return (
    <SubscriptionContext.Provider
      value={{
        currentPlan,
        planDetails,
        isActive,
        expiryDate,
        upgradePlan,
        downgradePlan,
        cancelSubscription,
        isLoading,
      }}
    >
      {children}
    </SubscriptionContext.Provider>
  );
}

export function useSubscription() {
  const context = useContext(SubscriptionContext);
  if (context === undefined) {
    throw new Error('useSubscription must be used within a SubscriptionProvider');
  }
  return context;
}

export { plans };
