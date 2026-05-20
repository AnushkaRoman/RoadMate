'use client';

import {
  Bell,
  BookText,
  Car,
  Fuel,
  LayoutDashboard,
  LogOut,
  Menu,
  Moon,
  Settings,
  ShieldCheck,
  Sun,
  User,
  Wrench,
  Compass,
  Crown,
  CreditCard
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ReactNode, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useTheme } from 'next-themes';
import { useAuth } from '@/contexts/auth-context';
import { useSubscription } from '@/contexts/subscription-context';

import { Icons } from '@/components/icons';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { getOverdueReminders } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { useIsMobile } from '@/hooks/use-mobile';
import { Badge } from '@/components/ui/badge';

type NavItem = {
  href: string;
  label: string;
  icon: React.ElementType;
  match?: (pathname: string) => boolean;
};

const navItems: NavItem[] = [
  {
    href: '/dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
    match: (p) => p === '/dashboard',
  },
  { href: '/find-fuel', label: 'Find Fuel/Charge', icon: Fuel },
  { href: '/vehicles', label: 'My Vehicles', icon: Car },
  { href: '/logbook', label: 'Logbook', icon: BookText },
  { href: '/reminders', label: 'Reminders', icon: Bell },
  { href: '/services', label: 'Book Service', icon: Wrench },
  { href: '/explore', label: 'Explore', icon: Compass },
];

const adminNavItems: NavItem[] = [
  { href: '/admin', label: 'Admin', icon: ShieldCheck },
];

function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === 'dark' ? 'light' : 'dark');
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggleTheme}
      className="h-7 w-7"
    >
      <Sun className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
      <Moon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
      <span className="sr-only">Toggle theme</span>
    </Button>
  );
}

export function AppLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, userProfile, signOut: handleSignOut } = useAuth();
  const { currentPlan, planDetails, isActive: isPlanActive } = useSubscription();

  const [isClient, setIsClient] = useState(false);
  const [overdueCount, setOverdueCount] = useState(0);
  
  useEffect(() => {
    setIsClient(true);
    // Load overdue reminders count
    const overdueReminders = getOverdueReminders();
    setOverdueCount(overdueReminders.length);
  }, []);

  const isAppPage =
    !['/login', '/', '/mechanic', '/admin'].includes(pathname) && 
    !pathname.startsWith('/_next') &&
    !pathname.startsWith('/mechanic/') &&
    !pathname.startsWith('/admin/');

  if (!isClient) {
    // Render only children on the server for app pages to avoid hydration mismatch
    return <>{children}</>;
  }
  
  if (!isAppPage) {
    return <>{children}</>;
  }

  const isActive = (item: NavItem) => {
    if (item.match) return item.match(pathname);
    return pathname.startsWith(item.href);
  };

  return (
    <SidebarProvider>
      <Sidebar collapsible="icon">
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
            <Icons.logo className="w-8 h-8 text-primary" />
            <span className="text-lg font-semibold text-sidebar-primary group-data-[collapsed=icon]:hidden">
              RoadMate
            </span>
          </Link>
        </SidebarHeader>
        <SidebarContent className="pt-4">
          <SidebarMenu>
            {navItems.map((item) => {
              const hasNotification = item.label === 'Reminders' && overdueCount > 0;
              return (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item)}
                    tooltip={item.label}
                    className="group relative"
                  >
                    <Link href={item.href} className="flex items-center gap-3">
                      <item.icon className="transition-transform group-hover:scale-110" />
                      <span>{item.label}</span>
                      {hasNotification && (
                        <Badge variant="destructive" className="ml-auto h-5 px-1.5 text-xs group-data-[collapsed=icon]:hidden">
                          {overdueCount}
                        </Badge>
                      )}
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
          <SidebarSeparator className="my-4" />
          <SidebarMenu>
            {adminNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <SidebarMenuButton
                  asChild
                  isActive={isActive(item)}
                  tooltip={item.label}
                  className="group"
                >
                  <Link href={item.href} className="flex items-center gap-3">
                    <item.icon className="transition-transform group-hover:scale-110" />
                    <span>{item.label}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background/95 px-4 backdrop-blur-sm sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 sm:py-4">
          <SidebarTrigger className="md:hidden" />
          <div className="ml-auto flex items-center gap-2">
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="h-7 w-7 relative">
                  <Bell className="h-5 w-5" />
                  {overdueCount > 0 && (
                    <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground flex items-center justify-center">
                      {overdueCount}
                    </span>
                  )}
                  <span className="sr-only">Notifications</span>
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Notifications</SheetTitle>
                  <SheetDescription>
                    You have {overdueCount} overdue reminder{overdueCount !== 1 ? 's' : ''}.
                  </SheetDescription>
                </SheetHeader>
                <div className="mt-4 space-y-4">
                  <p className="text-sm text-muted-foreground">
                    <Link href="/reminders" className="text-primary hover:underline">
                      View all reminders →
                    </Link>
                  </p>
                  {overdueCount > 0 && (
                    <div className="p-3 rounded-lg border border-destructive/50 bg-destructive/5">
                      <h4 className="font-semibold">Attention Required</h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        You have {overdueCount} overdue reminder{overdueCount !== 1 ? 's' : ''} that need your attention.
                      </p>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  className="relative h-7 w-7 rounded-full"
                >
                  <Avatar className="h-full w-full">
                    <AvatarImage
                      src="https://github.com/shadcn.png"
                      alt="@shadcn"
                    />
                    <AvatarFallback>
                      <User />
                    </AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className="w-56" align="end" forceMount>
                <DropdownMenuLabel className="font-normal">
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium leading-none">
                      {userProfile?.displayName || user?.email?.split('@')[0] || 'User'}
                    </p>
                    <p className="text-xs leading-none text-muted-foreground">
                      {user?.email || 'user@example.com'}
                    </p>
                    {currentPlan !== 'free' && planDetails && (
                      <Badge variant="secondary" className="mt-2 w-fit">
                        <Crown className="mr-1 h-3 w-3" />
                        {planDetails.name}
                      </Badge>
                    )}
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <User className="mr-2 h-4 w-4" />
                  <span>Profile</span>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <Settings className="mr-2 h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => router.push('/subscription')}>
                  <CreditCard className="mr-2 h-4 w-4" />
                  <span>Subscription</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleSignOut}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Log out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="flex-1">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={pathname}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
