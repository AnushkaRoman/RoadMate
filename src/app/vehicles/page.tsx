'use client';
import { Bike, Bolt, Car, PlusCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

import { PageHeader } from '@/components/common/page-header';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { type Vehicle } from '@/lib/data';
import { getVehicles, addVehicle as saveVehicle } from '@/lib/storage';
import { AddVehicleDialog } from './add-vehicle-dialog';

const vehicleIcons = {
  '4W': Car,
  '2W': Bike,
  EV: Bolt,
};

export default function VehiclesPage() {
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  useEffect(() => {
    // Load vehicles from localStorage
    setVehicles(getVehicles());
  }, []);

  const handleAddVehicle = (newVehicle: Omit<Vehicle, 'id' | 'imageUrl' | 'imageHint'>) => {
    const vehicleToAdd: Vehicle = {
      ...newVehicle,
      id: `v${Date.now()}`,
      imageUrl: newVehicle.type === '4W' ? '/maruti-suzuki-swift.jpg' : '/Honda-Activa-6G.jpg',
      imageHint: `${newVehicle.name} ${newVehicle.model}`
    };
    saveVehicle(vehicleToAdd);
    setVehicles((prev) => [vehicleToAdd, ...prev]);
  };

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="My Vehicles"
        description="Manage all your registered vehicles here."
      >
        <Button onClick={() => setIsDialogOpen(true)}>
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Vehicle
        </Button>
      </PageHeader>

      <AddVehicleDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onAddVehicle={handleAddVehicle}
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {vehicles.map((vehicle) => {
          const Icon = vehicleIcons[vehicle.type];
          return (
            <Link href={`/vehicles/${vehicle.id}`} key={vehicle.id} className="group">
              <Card className="overflow-hidden h-full transition-shadow hover:shadow-lg">
                <CardHeader className="p-0">
                  <div className="relative h-48 w-full">
                    <Image
                      src={vehicle.imageUrl}
                      alt={vehicle.name}
                      fill
                      className="object-cover transition-transform group-hover:scale-105"
                      data-ai-hint={vehicle.imageHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-4">
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-lg">{vehicle.name}</CardTitle>
                    <Badge
                      variant={vehicle.type === 'EV' ? 'default' : 'secondary'}
                    >
                      {vehicle.type}
                    </Badge>
                  </div>
                  <CardDescription className="mt-1">
                    {vehicle.number}
                  </CardDescription>
                </CardContent>
                <CardFooter className="px-4 pb-4">
                  <Button variant="outline" className="w-full">
                    View Details
                  </Button>
                </CardFooter>
              </Card>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
