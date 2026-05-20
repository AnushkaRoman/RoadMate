'use client';

import {
  Car,
  Fuel,
  BookText,
  Bell,
  ShieldCheck,
  Wrench,
  LifeBuoy,
  Compass,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react';
import Link from 'next/link';
import { motion } from 'framer-motion';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { PageHeader } from '@/components/common/page-header';
import { Icons } from '@/components/icons';
import { vehicles, reminders, logbookEntries } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

const featureCards = [
  {
    href: '/vehicles',
    icon: Car,
    title: 'My Vehicles',
    description: 'Manage your cars and bikes',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-500',
  },
  {
    href: '/find-fuel',
    icon: Fuel,
    title: 'Find Fuel',
    description: 'Nearby fuel or EV stations',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-500',
  },
  {
    href: '/logbook',
    icon: BookText,
    title: 'Logbook',
    description: 'Track expenses & mileage',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-500',
  },
  {
    href: '/reminders',
    icon: Bell,
    title: 'Reminders',
    description: 'Insurance, PUC, Service',
    bgColor: 'bg-purple-100 dark:bg-purple-900/30',
    iconColor: 'text-purple-500',
  },
];

const secondaryActions = [
  {
    href: '/sos',
    icon: LifeBuoy,
    title: 'SOS',
    description: 'Emergency roadside help',
    bgColor: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-500',
  },
  {
    href: '/services',
    icon: Wrench,
    title: 'Book Service',
    description: 'Schedule maintenance',
    bgColor: 'bg-indigo-100 dark:bg-indigo-900/30',
    iconColor: 'text-indigo-500',
  },
  {
    href: '/health',
    icon: Icons.vehicleHealth,
    title: 'Vehicle Health',
    description: 'Check your vehicle status',
    bgColor: 'bg-teal-100 dark:bg-teal-900/30',
    iconColor: 'text-teal-500',
  },
  {
    href: '/explore',
    icon: Compass,
    title: 'Explore',
    description: 'Discover nearby places',
    bgColor: 'bg-orange-100 dark:bg-orange-900/30',
    iconColor: 'text-orange-500',
  },
];

const adminAction = {
  href: '/admin',
  icon: ShieldCheck,
  title: 'Admin Panel',
  description: 'Manage the platform',
  bgColor: 'bg-slate-200 dark:bg-slate-700/30',
  iconColor: 'text-slate-500',
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
    },
  },
};

export default function DashboardPage() {
  // Calculate quick stats
  const totalVehicles = vehicles.length;
  const overdueReminders = reminders.filter(r => r.isOverdue).length;
  const totalSpent = logbookEntries.reduce((sum, entry) => sum + entry.cost, 0);
  const recentExpense = logbookEntries[0];

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Welcome Back!"
        description="Your smart vehicle companion at your service."
      />

      {/* Quick Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8"
      >
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-blue-600 dark:text-blue-400">Total Vehicles</CardDescription>
            <CardTitle className="text-3xl text-blue-700 dark:text-blue-300">{totalVehicles}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-blue-600 dark:text-blue-400">
              <Car className="h-4 w-4" />
              <span>Active in garage</span>
            </div>
          </CardContent>
        </Card>

        <Card className={overdueReminders > 0 ? "bg-gradient-to-br from-red-50 to-red-100 dark:from-red-950 dark:to-red-900 border-red-200" : "bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200"}>
          <CardHeader className="pb-3">
            <CardDescription className={overdueReminders > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}>Reminders</CardDescription>
            <CardTitle className={`text-3xl ${overdueReminders > 0 ? "text-red-700 dark:text-red-300" : "text-green-700 dark:text-green-300"}`}>
              {overdueReminders > 0 ? overdueReminders : reminders.length}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className={`flex items-center gap-2 text-xs ${overdueReminders > 0 ? "text-red-600 dark:text-red-400" : "text-green-600 dark:text-green-400"}`}>
              {overdueReminders > 0 ? (
                <>
                  <AlertTriangle className="h-4 w-4" />
                  <span>Overdue actions</span>
                </>
              ) : (
                <>
                  <Bell className="h-4 w-4" />
                  <span>All on track</span>
                </>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-purple-600 dark:text-purple-400">Total Spent</CardDescription>
            <CardTitle className="text-3xl text-purple-700 dark:text-purple-300">₹{totalSpent.toLocaleString('en-IN')}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-purple-600 dark:text-purple-400">
              <TrendingUp className="h-4 w-4" />
              <span>This month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200">
          <CardHeader className="pb-3">
            <CardDescription className="text-orange-600 dark:text-orange-400">Recent Expense</CardDescription>
            <CardTitle className="text-3xl text-orange-700 dark:text-orange-300">₹{recentExpense.cost}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center gap-2 text-xs text-orange-600 dark:text-orange-400">
              <BookText className="h-4 w-4" />
              <span>{recentExpense.description}</span>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {featureCards.map((card) => (
          <motion.div key={card.title} variants={itemVariants}>
            <Link href={card.href} passHref>
              <Card className="h-full transform transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
                <CardHeader>
                  <div
                    className={`mb-4 flex h-12 w-12 items-center justify-center rounded-lg ${card.bgColor}`}
                  >
                    <card.icon className={`h-6 w-6 ${card.iconColor}`} />
                  </div>
                  <CardTitle>{card.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground">
                    {card.description}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </motion.div>
        ))}
      </motion.div>

      <div className="mt-12">
        <h2 className="mb-6 text-2xl font-bold tracking-tight">More Actions</h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4"
        >
          {secondaryActions.map((action) => (
            <motion.div key={action.title} variants={itemVariants}>
              <Link
                href={action.href}
                passHref
                className="group flex flex-col items-center justify-center space-y-2 rounded-xl border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${action.bgColor}`}
                >
                  <action.icon className={`h-6 w-6 ${action.iconColor}`} />
                </div>
                <span className="text-sm font-medium">{action.title}</span>
              </Link>
            </motion.div>
          ))}
          <motion.div variants={itemVariants}>
             <Link
                href={adminAction.href}
                passHref
                className="group flex flex-col items-center justify-center space-y-2 rounded-xl border bg-card p-4 text-center transition-colors hover:bg-accent hover:text-accent-foreground"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-full ${adminAction.bgColor}`}
                >
                  <adminAction.icon className={`h-6 w-6 ${adminAction.iconColor}`} />
                </div>
                <span className="text-sm font-medium">{adminAction.title}</span>
              </Link>
          </motion.div>
        </motion.div>
      </div>

    </div>
  );
}
