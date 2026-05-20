'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { Bike, Car, Bolt } from 'lucide-react';
import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { AddVehicleSchema, type AddVehicleValues } from '@/lib/schemas';

type AddVehicleDialogProps = {
  isOpen: boolean;
  onOpenChange: (isOpen: boolean) => void;
  onAddVehicle: (vehicle: AddVehicleValues) => void;
};

export function AddVehicleDialog({
  isOpen,
  onOpenChange,
  onAddVehicle,
}: AddVehicleDialogProps) {
  const { toast } = useToast();
  const form = useForm<AddVehicleValues>({
    resolver: zodResolver(AddVehicleSchema),
    defaultValues: {
      name: '',
      type: '4W',
      model: '',
      number: '',
    },
  });

  const onSubmit = (data: AddVehicleValues) => {
    onAddVehicle(data);
    toast({
      title: 'Vehicle Added',
      description: `${data.name} has been added to your garage.`,
    });
    onOpenChange(false);
    form.reset();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Vehicle</DialogTitle>
          <DialogDescription>
            Enter the details of your new vehicle to add it to your garage.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Maruti Suzuki Swift" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="type"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle Type</FormLabel>
                  <Select
                    onValueChange={field.onChange}
                    defaultValue={field.value}
                  >
                    <FormControl>
                      <SelectTrigger>
                        <SelectValue placeholder="Select vehicle type" />
                      </SelectTrigger>
                    </FormControl>
                    <SelectContent>
                      <SelectItem value="4W">
                        <span className="flex items-center gap-2">
                          <Car className="h-4 w-4" /> 4-Wheeler
                        </span>
                      </SelectItem>
                      <SelectItem value="2W">
                        <span className="flex items-center gap-2">
                          <Bike className="h-4 w-4" /> 2-Wheeler
                        </span>
                      </SelectItem>
                      <SelectItem value="EV">
                        <span className="flex items-center gap-2">
                          <Bolt className="h-4 w-4" /> Electric Vehicle (EV)
                        </span>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="model"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Model</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., VXI" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="number"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Vehicle Number</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., MH 12 AB 1234" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Add Vehicle</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
