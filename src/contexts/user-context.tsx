"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { getUserType, setUserType as saveUserType, type UserType } from "@/lib/storage";

interface UserContextType {
  userType: UserType;
  setUserType: (type: UserType) => void;
  isLoading: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [userType, setUserTypeState] = useState<UserType>("user");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Load user type from localStorage on mount
    const storedType = getUserType();
    setUserTypeState(storedType);
    setIsLoading(false);
  }, []);

  const setUserType = (type: UserType) => {
    setUserTypeState(type);
    saveUserType(type);
  };

  return (
    <UserContext.Provider value={{ userType, setUserType, isLoading }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
