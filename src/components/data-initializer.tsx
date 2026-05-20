"use client";

import { useEffect } from "react";
import { initializeStorage } from "@/lib/storage";
import { vehicles, reminders, logbookEntries } from "@/lib/data";

export function DataInitializer({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    // Initialize localStorage with default data if empty
    initializeStorage(vehicles, reminders, logbookEntries);
  }, []);

  return <>{children}</>;
}
