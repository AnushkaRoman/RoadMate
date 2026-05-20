"use client";

import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Wrench, DollarSign, Clock, CheckCircle, Calendar, TrendingUp, Users, Star } from "lucide-react";

const bookings = [
  {
    id: "B001",
    customer: "Rahul Sharma",
    vehicle: "Honda City - MH12AB1234",
    service: "General Service",
    status: "pending" as const,
    date: "2024-12-20",
    time: "10:00 AM",
    amount: 2500,
  },
  {
    id: "B002",
    customer: "Priya Patel",
    vehicle: "Maruti Swift - MH14CD5678",
    service: "Oil Change",
    status: "inprogress" as const,
    date: "2024-12-18",
    time: "02:00 PM",
    amount: 1200,
  },
  {
    id: "B003",
    customer: "Amit Kumar",
    vehicle: "Hyundai Creta - MH20XY9876",
    service: "Brake Service",
    status: "completed" as const,
    date: "2024-12-15",
    time: "11:00 AM",
    amount: 3500,
  },
  {
    id: "B004",
    customer: "Sneha Desai",
    vehicle: "Tata Nexon - MH43AB1122",
    service: "AC Repair",
    status: "pending" as const,
    date: "2024-12-21",
    time: "03:00 PM",
    amount: 4500,
  },
];

const stats = [
  {
    title: "Total Bookings",
    value: "24",
    change: "+12%",
    icon: Calendar,
    color: "text-blue-600",
    bgColor: "bg-blue-100 dark:bg-blue-950",
  },
  {
    title: "Earnings This Month",
    value: "₹45,600",
    change: "+18%",
    icon: DollarSign,
    color: "text-green-600",
    bgColor: "bg-green-100 dark:bg-green-950",
  },
  {
    title: "Active Customers",
    value: "18",
    change: "+5",
    icon: Users,
    color: "text-purple-600",
    bgColor: "bg-purple-100 dark:bg-purple-950",
  },
  {
    title: "Average Rating",
    value: "4.8",
    change: "⭐",
    icon: Star,
    color: "text-yellow-600",
    bgColor: "bg-yellow-100 dark:bg-yellow-950",
  },
];

const statusColors = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  inprogress: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  completed: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
};

const statusLabels = {
  pending: "Pending",
  inprogress: "In Progress",
  completed: "Completed",
};

export default function MechanicDashboard() {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Service Provider Dashboard"
        description="Manage your bookings and track your earnings"
      />

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
                <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                  <Icon className={`h-5 w-5 ${stat.color}`} />
                </div>
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold">{stat.value}</div>
                <p className="text-xs text-muted-foreground mt-1">
                  <span className="text-green-600">{stat.change}</span> from last month
                </p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Bookings Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            Service Bookings
          </CardTitle>
          <CardDescription>Manage and track all your service appointments</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Vehicle</TableHead>
                <TableHead>Service</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {bookings.map((booking) => (
                <TableRow key={booking.id}>
                  <TableCell className="font-medium">{booking.id}</TableCell>
                  <TableCell>{booking.customer}</TableCell>
                  <TableCell className="text-sm text-muted-foreground">{booking.vehicle}</TableCell>
                  <TableCell>{booking.service}</TableCell>
                  <TableCell>
                    <div className="flex flex-col">
                      <span className="text-sm">{booking.date}</span>
                      <span className="text-xs text-muted-foreground">{booking.time}</span>
                    </div>
                  </TableCell>
                  <TableCell className="font-semibold">₹{booking.amount.toLocaleString()}</TableCell>
                  <TableCell>
                    <Badge variant="secondary" className={statusColors[booking.status]}>
                      {statusLabels[booking.status]}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex gap-2">
                      {booking.status === "pending" && (
                        <Button size="sm" variant="outline">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Accept
                        </Button>
                      )}
                      {booking.status === "inprogress" && (
                        <Button size="sm">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Complete
                        </Button>
                      )}
                      {booking.status === "completed" && (
                        <Button size="sm" variant="ghost">
                          View
                        </Button>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Working Hours
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">Mon - Sat: 9:00 AM - 7:00 PM</p>
            <Button variant="outline" className="w-full">Update Schedule</Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">24 completed jobs this month</p>
            <Button variant="outline" className="w-full">View Analytics</Button>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Star className="h-5 w-5" />
              Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-3">4.8/5 from 18 customers</p>
            <Button variant="outline" className="w-full">View Feedback</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
