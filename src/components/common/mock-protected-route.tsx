"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { MockAuthService } from "@/lib/mock-auth";

export function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const router = useRouter();

  useEffect(() => {
    if (!MockAuthService.isAuthenticated()) {
      router.push("/login");
    }
  }, [router]);

  if (!MockAuthService.isAuthenticated()) {
    return null;
  }

  return <>{children}</>;
}
