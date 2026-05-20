"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  Bike,
  Bolt,
  Car,
  ChevronRight,
  Fuel,
  Loader2,
  Map,
  MapPin,
  Route,
  Navigation,
  ExternalLink,
} from 'lucide-react';
import { useActionState, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import dynamic from "next/dynamic";

import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { findFuelAndChargeAction, type FormState } from "./actions";
import { FindFuelFormSchema, type FindFuelFormValues } from "./schemas";
import { ScrollArea } from "@/components/ui/scroll-area";

const MapView = dynamic(() => import("@/components/common/map-view"), {
  ssr: false,
  loading: () => (
    <div className="h-full min-h-[400px] w-full bg-muted rounded-lg flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});

const initialState: FormState = {
  locations: [],
  optimalRoute: "",
};

export function FindFuelForm() {
  const { toast } = useToast();
  const [state, formAction, isSubmitting] = useActionState(
    findFuelAndChargeAction,
    initialState
  );

  const form = useForm<FindFuelFormValues>({
    resolver: zodResolver(FindFuelFormSchema),
    defaultValues: {
      currentLocation: "18.5204, 73.8567", // Pune coordinates
      rangeNeeded: 50,
    },
  });

  const vehicleType = form.watch("vehicleType");

  useEffect(() => {
    if (state.error) {
      toast({
        variant: "destructive",
        title: "Error",
        description: state.error,
      });
    }
  }, [state, toast]);

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          form.setValue("currentLocation", `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`);
          toast({
            title: "Location Fetched",
            description: "Your current location has been set.",
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast({
            variant: "destructive",
            title: "Location Error",
            description: "Could not fetch your location. Please enter it manually.",
          });
        }
      );
    } else {
      toast({
        variant: "destructive",
        title: "Unsupported",
        description: "Geolocation is not supported by your browser.",
      });
    }
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Find Fuel & EV Charging</CardTitle>
          <CardDescription>
            Locate nearby stations with live availability and optimal routing.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form action={formAction}>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="currentLocation"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Location (Lat, Lng)</FormLabel>
                      <div className="flex gap-2">
                        <FormControl>
                          <Input
                            placeholder="e.g., 18.5204, 73.8567"
                            {...field}
                          />
                        </FormControl>
                        <Button
                          type="button"
                          variant="outline"
                          size="icon"
                          onClick={handleGetCurrentLocation}
                          aria-label="Get current location"
                        >
                          <Navigation className="h-4 w-4" />
                        </Button>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="rangeNeeded"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Range Needed (km)</FormLabel>
                      <FormControl>
                        <Input type="number" placeholder="50" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="vehicleType"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Vehicle Type</FormLabel>
                    <Select
                      onValueChange={field.onChange}
                      defaultValue={field.value}
                      name={field.name}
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

              {vehicleType && (
                <FormField
                  control={form.control}
                  name={vehicleType === "EV" ? "chargeType" : "fuelType"}
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>
                        {vehicleType === "EV" ? "Charge Type" : "Fuel Type"}
                      </FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        name={field.name}
                      >
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue
                              placeholder={
                                vehicleType === "EV"
                                  ? "Select charge type"
                                  : "Select fuel type"
                              }
                            />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {vehicleType === "EV" ? (
                            <>
                              <SelectItem value="Level 1">Level 1</SelectItem>
                              <SelectItem value="Level 2">Level 2</SelectItem>
                              <SelectItem value="DC Fast Charging">
                                DC Fast Charging
                              </SelectItem>
                            </>
                          ) : (
                            <>
                              <SelectItem value="Petrol">Petrol</SelectItem>
                              <SelectItem value="Diesel">Diesel</SelectItem>
                              <SelectItem value="CNG">CNG</SelectItem>
                            </>
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isSubmitting} className="w-full">
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Searching...
                  </>
                ) : (
                  "Find Stations"
                )}
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>

      {isSubmitting && (
        <div className="mt-8 text-center">
          <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
          <p className="mt-2 text-muted-foreground">
            Finding best options for you...
          </p>
        </div>
      )}

      {!isSubmitting && state.locations.length > 0 && (
        <div className="mt-8">
            <Card>
                <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Route className="h-6 w-6 text-primary" />
                    Optimal Route
                </CardTitle>
                </CardHeader>
                <CardContent>
                <p className="text-muted-foreground">{state.optimalRoute}</p>
                </CardContent>
            </Card>

            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                <div className="space-y-4">
                    <h3 className="text-xl font-semibold">
                    Found {state.locations.length} Stations
                    </h3>
                    <ScrollArea className="h-[450px] pr-4">
                        <div className="space-y-4">
                        {state.locations.map((location, index) => (
                        <Card key={index} className="overflow-hidden">
                            <CardHeader className="flex flex-row items-start justify-between gap-4">
                            <div>
                                <CardTitle>{location.name}</CardTitle>
                                <CardDescription className="flex items-center gap-1 pt-1">
                                <MapPin className="h-3 w-3" />
                                {location.address}
                                </CardDescription>
                            </div>
                            <span
                                className={cn(
                                "text-sm font-semibold",
                                location.availability.toLowerCase() === "available"
                                    ? "text-green-600"
                                    : "text-orange-500"
                                )}
                            >
                                {location.availability}
                            </span>
                            </CardHeader>
                            <CardContent className="grid grid-cols-2 gap-4 text-sm">
                            <div className="flex items-center gap-2">
                                <Map className="h-4 w-4 text-muted-foreground" />
                                <span>{location.distance} km away</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                <span>~{location.estimatedTime} mins travel</span>
                            </div>
                            </CardContent>
                            <CardFooter className="bg-secondary/50 px-6 py-3 flex justify-between items-center">
                            <div className="flex flex-wrap gap-2">
                                {(location.fuelTypes || location.chargeTypes)?.map(
                                (type) => (
                                    <div
                                    key={type}
                                    className="flex items-center gap-1.5 text-xs text-muted-foreground"
                                    >
                                    {location.fuelTypes ? (
                                        <Fuel className="h-3 w-3" />
                                    ) : (
                                        <Bolt className="h-3 w-3" />
                                    )}
                                    <span>{type}</span>
                                    </div>
                                )
                                )}
                            </div>
                            <a
                                href={`https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                            >
                                <ExternalLink className="h-4 w-4" />
                                Open in Maps
                            </a>
                            </CardFooter>
                        </Card>
                        ))}
                        </div>
                    </ScrollArea>
                </div>
                <Card className="p-0 overflow-hidden sticky top-20">
                    <MapView locations={state.locations} className="h-[520px]" />
                </Card>
            </div>
        </div>
      )}

      {!isSubmitting && state.optimalRoute && state.locations.length === 0 && (
        <Alert className="mt-8">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>No Stations Found</AlertTitle>
          <AlertDescription>
            We couldn't find any matching stations based on your criteria.
            Please try adjusting your search.
          </AlertDescription>
        </Alert>
      )}
    </>
  );
}
