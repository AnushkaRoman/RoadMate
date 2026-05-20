'use client';
import {
  Gauge,
  Thermometer,
  Droplets,
  BatteryCharging,
  AlertTriangle,
  CheckCircle2,
  TrendingUp,
  Wrench,
  Calendar,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useState } from 'react';

import { PageHeader } from '@/components/common/page-header';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Icons } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { vehicles } from '@/lib/data';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import Link from 'next/link';

const healthStats = [
  {
    icon: Icons.vehicleHealth,
    title: 'Overall Health',
    value: 92,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    unit: '%',
    description: 'Excellent condition',
    status: 'good',
  },
  {
    icon: Gauge,
    title: 'Tire Pressure',
    value: 32,
    color: 'text-yellow-500',
    bgColor: 'bg-yellow-500/10',
    unit: ' PSI',
    description: 'Front-Left Slightly Low',
    status: 'warning',
  },
  {
    icon: Droplets,
    title: 'Engine Oil Level',
    value: 85,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    unit: '%',
    description: 'Optimal Level',
    status: 'good',
  },
  {
    icon: Thermometer,
    title: 'Coolant Temp',
    value: 95,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    unit: ' °C',
    description: 'Normal Operating Temp',
    status: 'good',
  },
  {
    icon: BatteryCharging,
    title: 'Battery Voltage',
    value: 12.6,
    color: 'text-green-500',
    bgColor: 'bg-green-500/10',
    unit: ' V',
    description: 'Healthy & Charged',
    status: 'good',
  },
];

const maintenanceRecommendations = [
  {
    title: 'Tire Rotation',
    description: 'Recommended every 10,000 km',
    priority: 'medium',
    dueIn: '2,000 km',
  },
  {
    title: 'Engine Oil Change',
    description: 'Recommended every 5,000 km',
    priority: 'high',
    dueIn: '500 km',
  },
  {
    title: 'Brake Inspection',
    description: 'Annual check recommended',
    priority: 'low',
    dueIn: '45 days',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function VehicleHealthPage() {
  const [selectedVehicle, setSelectedVehicle] = useState(vehicles[0]?.id || '');
  const vehicle = vehicles.find(v => v.id === selectedVehicle);

  const overallScore = Math.round(
    healthStats.reduce((sum, stat) => sum + (typeof stat.value === 'number' ? stat.value : 0), 0) / healthStats.length
  );

  const warningCount = healthStats.filter(s => s.status === 'warning').length;
  const goodCount = healthStats.filter(s => s.status === 'good').length;

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Vehicle Health Status"
        description="Live diagnostics and health monitoring for your vehicle."
      >
        <div className="flex items-center gap-4">
          <Select value={selectedVehicle} onValueChange={setSelectedVehicle}>
            <SelectTrigger className="w-[250px]">
              <SelectValue placeholder="Select vehicle" />
            </SelectTrigger>
            <SelectContent>
              {vehicles.map((v) => (
                <SelectItem key={v.id} value={v.id}>
                  {v.name} - {v.number}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </PageHeader>

      {/* Overall Health Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <Card className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950 border-green-200">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Icons.vehicleHealth className="h-6 w-6 text-green-600" />
              Overall Health Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div>
                <div className="text-5xl font-bold text-green-600">{overallScore}%</div>
                <p className="text-sm text-muted-foreground mt-2">
                  {goodCount} systems optimal • {warningCount} need attention
                </p>
              </div>
              <div className="relative h-32 w-32">
                <svg className="transform -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    className="text-green-200"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r="54"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="12"
                    strokeDasharray={`${2 * Math.PI * 54}`}
                    strokeDashoffset={`${2 * Math.PI * 54 * (1 - overallScore / 100)}`}
                    className="text-green-600"
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <CheckCircle2 className="h-8 w-8 text-green-600" />
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Health Stats Grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-8"
      >
        {healthStats.map((stat) => (
          <motion.div key={stat.title} variants={itemVariants}>
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{stat.title}</CardTitle>
                  <div className={`flex h-10 w-10 items-center justify-center rounded-lg ${stat.bgColor}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="flex items-baseline gap-2 mb-3">
                  <span className={`text-4xl font-bold ${stat.color}`}>{stat.value}</span>
                  <span className="text-muted-foreground">{stat.unit}</span>
                </div>
                <Progress value={typeof stat.value === 'number' ? stat.value : 0} className="h-2 mb-3" />
                <div className="flex items-center gap-2">
                  {stat.status === 'good' ? (
                    <CheckCircle2 className="h-4 w-4 text-green-500" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 text-yellow-500" />
                  )}
                  <CardDescription>{stat.description}</CardDescription>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </motion.div>

      {/* Maintenance Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Wrench className="h-5 w-5" />
                Maintenance Recommendations
              </CardTitle>
              <CardDescription>Upcoming maintenance based on your vehicle's health</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {maintenanceRecommendations.map((rec, index) => (
                <div key={index} className="flex items-start gap-4 p-4 border rounded-lg hover:bg-accent transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold">{rec.title}</h4>
                      <Badge
                        variant={rec.priority === 'high' ? 'destructive' : rec.priority === 'medium' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {rec.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">{rec.description}</p>
                    <div className="flex items-center gap-1 mt-2 text-sm">
                      <Calendar className="h-3 w-3" />
                      <span>Due in: {rec.dueIn}</span>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" asChild>
                    <Link href="/services">Book Service</Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Diagnostic History */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="h-5 w-5" />
                Health Trend
              </CardTitle>
              <CardDescription>Last 30 days</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Average Score</span>
                    <span className="font-semibold">91%</span>
                  </div>
                  <Progress value={91} className="h-2" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Best Day</span>
                    <span className="font-semibold text-green-600">95%</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span>Worst Day</span>
                    <span className="font-semibold text-yellow-600">87%</span>
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter>
              <Alert>
                <CheckCircle2 className="h-4 w-4" />
                <AlertTitle>Great Performance!</AlertTitle>
                <AlertDescription className="text-xs">
                  Your vehicle health has been consistently excellent
                </AlertDescription>
              </Alert>
            </CardFooter>
          </Card>
        </div>
      </div>
    </div>
  );
}
