"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Icons } from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { MockAuthService } from "@/lib/mock-auth";
import { Car, Sparkles, AlertCircle, CheckCircle2, User, Wrench, Shield } from "lucide-react";
import { useUser } from "@/contexts/user-context";
import type { UserType } from "@/lib/storage";

const userTypes = [
  {
    type: "user" as UserType,
    title: "Vehicle Owner",
    description: "Manage vehicles, track expenses, book services",
    icon: User,
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50 dark:bg-blue-950",
  },
  {
    type: "mechanic" as UserType,
    title: "Service Provider",
    description: "Manage service requests and bookings",
    icon: Wrench,
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50 dark:bg-green-950",
  },
  {
    type: "admin" as UserType,
    title: "Administrator",
    description: "System administration and analytics",
    icon: Shield,
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50 dark:bg-purple-950",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const { setUserType } = useUser();
  const [selectedType, setSelectedType] = useState<UserType | null>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedType) return;

    setError(null);
    setSuccess(null);
    setIsLoading(true);
    
    try {
      // Set user type first
      setUserType(selectedType);
      
      // Mock sign in
      await MockAuthService.signIn(email || `${selectedType}@roadmate.com`, password || "password");
      
      setSuccess("Login successful!");
      
      // Route based on user type
      setTimeout(() => {
        switch (selectedType) {
          case "mechanic":
            router.push("/mechanic");
            break;
          case "admin":
            router.push("/admin");
            break;
          default:
            router.push("/dashboard");
        }
      }, 800);
    } catch (err: any) {
      setError(err.message || "Login failed");
      setIsLoading(false);
    }
  };

  const handleQuickLogin = (type: UserType) => {
    setSelectedType(type);
    setEmail(`${type}@roadmate.com`);
    setPassword("demo123");
    // Auto-submit after a brief delay
    setTimeout(() => {
      setUserType(type);
      MockAuthService.signIn(`${type}@roadmate.com`, "demo123").then(() => {
        setSuccess("Login successful!");
        setTimeout(() => {
          switch (type) {
            case "mechanic":
              router.push("/mechanic");
              break;
            case "admin":
              router.push("/admin");
              break;
            default:
              router.push("/dashboard");
          }
        }, 800);
      });
    }, 300);
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-5xl"
      >
        <div className="text-center mb-8">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl mb-4"
          >
            <Car className="w-8 h-8 text-white" />
          </motion.div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            RoadMate
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Select your account type to continue
          </p>
        </div>

        {error && (
          <Alert variant="destructive" className="mb-4 max-w-md mx-auto">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}
        {success && (
          <Alert className="mb-4 max-w-md mx-auto bg-green-50 border-green-200 text-green-800 dark:bg-green-950 dark:border-green-800">
            <CheckCircle2 className="h-4 w-4" />
            <AlertDescription>{success}</AlertDescription>
          </Alert>
        )}

        {!selectedType ? (
          /* Role Selection */
          <div className="grid md:grid-cols-3 gap-6">
            {userTypes.map((userType) => {
              const Icon = userType.icon;
              return (
                <motion.div
                  key={userType.type}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.1 * userTypes.indexOf(userType) }}
                >
                  <Card
                    className={`cursor-pointer transition-all hover:shadow-xl hover:scale-105 border-2 ${userType.bgColor}`}
                    onClick={() => handleQuickLogin(userType.type)}
                  >
                    <CardHeader className="text-center pb-3">
                      <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${userType.color} flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                        <Icon className="w-8 h-8 text-white" />
                      </div>
                      <CardTitle className="text-xl">{userType.title}</CardTitle>
                      <CardDescription className="mt-2 text-sm">{userType.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <Button className={`w-full bg-gradient-to-r ${userType.color} hover:opacity-90 text-white shadow-md`}>
                        <Sparkles className="mr-2 h-4 w-4" />
                        Quick Login
                      </Button>
                      <p className="text-xs text-center text-muted-foreground mt-3">
                        {userType.type}@roadmate.com
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        ) : (
          /* Login Form */
          <Card className="max-w-md mx-auto shadow-2xl border-0 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm">
            <CardHeader>
              <div className="flex items-center gap-3 mb-2">
                {(() => {
                  const selected = userTypes.find(ut => ut.type === selectedType);
                  if (!selected) return null;
                  const Icon = selected.icon;
                  return (
                    <>
                      <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${selected.color} flex items-center justify-center shadow-lg`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <CardTitle>{selected.title}</CardTitle>
                        <CardDescription className="text-xs">{selected.description}</CardDescription>
                      </div>
                    </>
                  );
                })()}
              </div>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder={`${selectedType}@roadmate.com`}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full"
                    onClick={() => {
                      setSelectedType(null);
                      setEmail("");
                      setPassword("");
                      setError(null);
                    }}
                    disabled={isLoading}
                  >
                    Back
                  </Button>
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700"
                    disabled={isLoading}
                  >
                    {isLoading ? "Signing in..." : "Sign In"}
                  </Button>
                </div>
                <p className="text-xs text-center text-muted-foreground mt-4">
                  Enter your credentials to continue
                </p>
              </form>
            </CardContent>
          </Card>
        )}

        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Professional Vehicle Management System
        </p>
      </motion.div>
    </div>
  );
}
