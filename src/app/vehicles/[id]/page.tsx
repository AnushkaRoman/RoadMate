'use client';

import { logbookEntries, reminders } from '@/lib/data';
import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { PageHeader } from '@/components/common/page-header';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ArrowLeft, Edit, Trash2, FileText, Bell, TrendingUp, Fuel, Calendar, DollarSign } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { useToast } from '@/hooks/use-toast';
import { useState, useEffect } from 'react';
import { getVehicleById, deleteVehicle, getReminders, getLogbookEntries } from '@/lib/storage';
import type { Vehicle, Reminder, LogbookEntry } from '@/lib/data';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

export default function VehicleDetailsPage({
  params,
}: {
  params: { id: string };
}) {
  const { toast } = useToast();
  const router = useRouter();
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [vehicle, setVehicle] = useState<Vehicle | null>(null);
  const [vehicleReminders, setVehicleReminders] = useState<Reminder[]>([]);
  const [vehicleLogs, setVehicleLogs] = useState<LogbookEntry[]>([]);

  useEffect(() => {
    // Load vehicle from localStorage
    const v = getVehicleById(params.id);
    if (!v) {
      notFound();
    }
    setVehicle(v);

    // Load related data
    const allReminders = getReminders();
    setVehicleReminders(allReminders.filter(r => r.vehicleId === params.id));

    const allLogs = getLogbookEntries();
    setVehicleLogs(allLogs.slice(0, 3)); // Show last 3 entries
  }, [params.id]);

  if (!vehicle) {
    return <div>Loading...</div>;
  }

  // Get stats for this vehicle
  const totalSpent = vehicleLogs.reduce((sum, log) => sum + log.cost, 0);
  const fuelEfficiency = vehicle.type === 'EV' ? 95 : 18; // Mock data
  const nextServiceDue = 5000 - 450; // Mock: km until service

  const handleEdit = () => {
    toast({
      title: "Edit Vehicle",
      description: "Vehicle editing feature coming soon!",
    });
  };

  const handleDeleteConfirm = () => {
    setIsDeleting(true);
    setTimeout(() => {
      deleteVehicle(vehicle.id);
      toast({
        title: "Vehicle Deleted",
        description: `${vehicle.name} has been removed from your garage.`,
        variant: "destructive",
      });
      setIsDeleting(false);
      setShowDeleteDialog(false);
      // Redirect to vehicles page
      router.push('/vehicles');
    }, 1000);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader title={vehicle.name} description={`${vehicle.model} • ${vehicle.number}`}>
        <div className="flex gap-2">
          <Button variant="outline" asChild>
            <Link href="/vehicles">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back
            </Link>
          </Button>
          <Button variant="outline" onClick={handleEdit}>
            <Edit className="mr-2 h-4 w-4" />
            Edit
          </Button>
          <Button variant="destructive" onClick={() => setShowDeleteDialog(true)} disabled={isDeleting}>
            <Trash2 className="mr-2 h-4 w-4" />
            {isDeleting ? 'Deleting...' : 'Delete'}
          </Button>
        </div>
      </PageHeader>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Image */}
        <div className="lg:col-span-2">
          <Card className="overflow-hidden">
            <div className="relative h-96 w-full">
              <Image
                src={vehicle.imageUrl}
                alt={vehicle.name}
                fill
                className="object-cover"
                data-ai-hint={vehicle.imageHint}
              />
              <Badge className="absolute top-4 right-4 text-lg px-4 py-2" variant={vehicle.type === 'EV' ? 'default' : 'secondary'}>
                {vehicle.type}
              </Badge>
            </div>
            <CardContent className="p-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Fuel className="h-6 w-6 mx-auto mb-2 text-primary" />
                  <div className="text-2xl font-bold">{fuelEfficiency}</div>
                  <div className="text-xs text-muted-foreground">{vehicle.type === 'EV' ? '% Battery' : 'km/l'}</div>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <TrendingUp className="h-6 w-6 mx-auto mb-2 text-green-500" />
                  <div className="text-2xl font-bold">{nextServiceDue}</div>
                  <div className="text-xs text-muted-foreground">km to service</div>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <DollarSign className="h-6 w-6 mx-auto mb-2 text-orange-500" />
                  <div className="text-2xl font-bold">₹{totalSpent}</div>
                  <div className="text-xs text-muted-foreground">Total spent</div>
                </div>
                <div className="text-center p-4 bg-secondary/50 rounded-lg">
                  <Bell className="h-6 w-6 mx-auto mb-2 text-purple-500" />
                  <div className="text-2xl font-bold">{vehicleReminders.length}</div>
                  <div className="text-xs text-muted-foreground">Reminders</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Expenses */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Recent Expenses
              </CardTitle>
              <CardDescription>Last 3 logbook entries</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {vehicleLogs.map((log) => (
                  <div key={log.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <div className="font-medium">{log.description}</div>
                      <div className="text-sm text-muted-foreground">{log.date}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">₹{log.cost.toLocaleString('en-IN')}</div>
                      <Badge variant="outline" className="text-xs">{log.category}</Badge>
                    </div>
                  </div>
                ))}
              </div>
              <Button variant="outline" className="w-full mt-4" asChild>
                <Link href="/logbook">View All Expenses</Link>
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Vehicle Info */}
          <Card>
            <CardHeader>
              <CardTitle>Vehicle Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Model</span>
                <span className="font-medium">{vehicle.model}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Type</span>
                <Badge variant={vehicle.type === 'EV' ? 'default' : 'secondary'}>
                  {vehicle.type}
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Registration</span>
                <span className="font-medium">{vehicle.number}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status</span>
                <Badge variant="default" className="bg-green-500">Active</Badge>
              </div>
            </CardContent>
          </Card>

          {/* Service Status */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="h-5 w-5" />
                Service Status
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm">Next Service</span>
                  <span className="text-sm font-medium">{nextServiceDue} km</span>
                </div>
                <Progress value={(nextServiceDue / 5000) * 100} className="h-2" />
              </div>
              <Button className="w-full" variant="outline" asChild>
                <Link href="/services">
                  <Calendar className="mr-2 h-4 w-4" />
                  Book Service
                </Link>
              </Button>
            </CardContent>
          </Card>

          {/* Active Reminders */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="h-5 w-5" />
                Active Reminders
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {vehicleReminders.length > 0 ? (
                vehicleReminders.map((reminder) => (
                  <div key={reminder.id} className="p-3 border rounded-lg">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{reminder.type}</span>
                      <Badge variant={reminder.isOverdue ? 'destructive' : 'secondary'} className="text-xs">
                        {reminder.isOverdue ? 'Overdue' : 'Upcoming'}
                      </Badge>
                    </div>
                    <div className="text-xs text-muted-foreground">Due: {reminder.dueDate}</div>
                  </div>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-4">No active reminders</p>
              )}
              <Button className="w-full" variant="outline" asChild>
                <Link href="/reminders">View All Reminders</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Vehicle?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete <strong>{vehicle.name}</strong>? This will permanently remove the vehicle and all associated data including reminders and logbook entries. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              disabled={isDeleting}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              {isDeleting ? 'Deleting...' : 'Yes, Delete Vehicle'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

