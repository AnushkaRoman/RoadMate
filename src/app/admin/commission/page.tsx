'use client';

import { motion } from 'framer-motion';
import { 
  DollarSign, 
  TrendingUp, 
  Users, 
  Receipt,
  IndianRupee,
  Building2,
  Calendar,
  ArrowUpRight,
  Download
} from 'lucide-react';

import { PageHeader } from '@/components/common/page-header';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { useToast } from '@/hooks/use-toast';

// Mock vendor commission data
const vendorBookings = [
  {
    id: 1,
    vendorName: 'Shivneri Auto Service',
    vendorType: 'Mechanic',
    bookingDate: '2024-01-15',
    serviceCost: 2500,
    commission: 125,
    status: 'settled',
    customer: 'Aaditya Patil'
  },
  {
    id: 2,
    vendorName: 'HP Petrol Pump - Alandi',
    vendorType: 'Fuel Station',
    bookingDate: '2024-01-14',
    serviceCost: 1800,
    commission: 90,
    status: 'pending',
    customer: 'Demo User'
  },
  {
    id: 3,
    vendorName: 'Quick Towing Services',
    vendorType: 'Towing',
    bookingDate: '2024-01-12',
    serviceCost: 5000,
    commission: 250,
    status: 'settled',
    customer: 'Aaditya Patil'
  },
  {
    id: 4,
    vendorName: 'Puncture Fix Pro',
    vendorType: 'Puncture Repair',
    bookingDate: '2024-01-10',
    serviceCost: 300,
    commission: 15,
    status: 'settled',
    customer: 'Demo User'
  },
  {
    id: 5,
    vendorName: 'Indian Oil EV Charging',
    vendorType: 'EV Charging',
    bookingDate: '2024-01-08',
    serviceCost: 450,
    commission: 22.5,
    status: 'pending',
    customer: 'Aaditya Patil'
  },
];

const stats = {
  totalBookings: vendorBookings.length,
  totalRevenue: vendorBookings.reduce((sum, b) => sum + b.serviceCost, 0),
  totalCommission: vendorBookings.reduce((sum, b) => sum + b.commission, 0),
  activeVendors: new Set(vendorBookings.map(b => b.vendorName)).size,
  pendingCommission: vendorBookings.filter(b => b.status === 'pending').reduce((sum, b) => sum + b.commission, 0),
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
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

export default function CommissionPage() {
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Report Generated",
      description: "Commission report has been downloaded successfully.",
    });
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <PageHeader
          title="Vendor Commission Tracking"
          description="Monitor platform earnings from vendor bookings (5% commission model)"
        />
        <Button onClick={handleExport} className="mt-4 md:mt-0">
          <Download className="mr-2 h-4 w-4" />
          Export Report
        </Button>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8"
      >
        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <Receipt className="h-4 w-4 text-blue-600 dark:text-blue-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.totalBookings}</div>
              <p className="text-xs text-muted-foreground mt-1">This month</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <IndianRupee className="h-4 w-4 text-green-600 dark:text-green-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalRevenue.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" />
                +12% from last month
              </p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Commission Earned</CardTitle>
              <DollarSign className="h-4 w-4 text-purple-600 dark:text-purple-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">₹{stats.totalCommission.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground mt-1">@ 5% commission rate</p>
            </CardContent>
          </Card>
        </motion.div>

        <motion.div variants={itemVariants}>
          <Card className="bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200 dark:border-orange-800">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium">Active Vendors</CardTitle>
              <Building2 className="h-4 w-4 text-orange-600 dark:text-orange-400" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats.activeVendors}</div>
              <p className="text-xs text-muted-foreground mt-1">Partner vendors</p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>

      {/* Commission Status */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Commission Breakdown</CardTitle>
            <CardDescription>By settlement status</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
              <div>
                <p className="text-sm font-medium">Settled</p>
                <p className="text-xs text-muted-foreground">Paid to platform</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-green-600">
                  ₹{(stats.totalCommission - stats.pendingCommission).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 bg-amber-50 dark:bg-amber-950 rounded-lg border border-amber-200 dark:border-amber-800">
              <div>
                <p className="text-sm font-medium">Pending</p>
                <p className="text-xs text-muted-foreground">Awaiting settlement</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-amber-600">
                  ₹{stats.pendingCommission.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Commission Model</CardTitle>
            <CardDescription>How we earn</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Receipt className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Service Booking</p>
                <p className="text-xs text-muted-foreground">User books vendor through platform</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <DollarSign className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">5% Platform Fee</p>
                <p className="text-xs text-muted-foreground">Transparent commission on service cost</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="p-2 bg-primary/10 rounded-full">
                <Users className="h-4 w-4 text-primary" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-medium">Vendor Settlement</p>
                <p className="text-xs text-muted-foreground">Monthly payout to vendors (95%)</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Bookings</CardTitle>
          <CardDescription>All vendor transactions with commission details</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Vendor</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Customer</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead className="text-right">Service Cost</TableHead>
                  <TableHead className="text-right">Commission (5%)</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {vendorBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-medium">#{booking.id.toString().padStart(4, '0')}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Building2 className="h-4 w-4 text-muted-foreground" />
                        {booking.vendorName}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{booking.vendorType}</Badge>
                    </TableCell>
                    <TableCell>{booking.customer}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="h-3 w-3" />
                        {new Date(booking.bookingDate).toLocaleDateString('en-IN')}
                      </div>
                    </TableCell>
                    <TableCell className="text-right font-medium">
                      ₹{booking.serviceCost.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-1 text-green-600 dark:text-green-400 font-semibold">
                        <ArrowUpRight className="h-3 w-3" />
                        ₹{booking.commission.toLocaleString()}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant={booking.status === 'settled' ? 'default' : 'secondary'}>
                        {booking.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
