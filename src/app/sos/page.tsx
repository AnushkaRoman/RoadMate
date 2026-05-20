'use client';

import {
  Ambulance,
  Car,
  HardHat,
  Wrench,
  Loader2,
  MapPin,
  Map,
  ChevronRight,
  LifeBuoy,
  ExternalLink,
  Phone,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';
import dynamic from 'next/dynamic';

import { PageHeader } from '@/components/common/page-header';
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { findSOSServices, type ServiceLocation } from './actions';
import { cn } from '@/lib/utils';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';

const MapView = dynamic(() => import('@/components/common/map-view'), {
  ssr: false,
  loading: () => (
    <div className="h-[400px] w-full bg-muted rounded-lg flex items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  ),
});

const sosOptions = [
  {
    icon: Wrench,
    title: 'Request Mechanic',
    description: 'Get help for breakdowns and repairs.',
    bgColor: 'bg-blue-100 dark:bg-blue-900/30',
    iconColor: 'text-blue-500',
    serviceType: 'mechanic',
  },
  {
    icon: Car,
    title: 'Request Towing',
    description: 'Arrange for your vehicle to be towed.',
    bgColor: 'bg-yellow-100 dark:bg-yellow-900/30',
    iconColor: 'text-yellow-500',
    serviceType: 'towing service',
  },
  {
    icon: HardHat,
    title: 'Puncture Repair',
    description: 'Get assistance for a flat tire.',
    bgColor: 'bg-green-100 dark:bg-green-900/30',
    iconColor: 'text-green-500',
    serviceType: 'puncture repair',
  },
  {
    icon: Ambulance,
    title: 'Medical Emergency',
    description: 'Request immediate medical assistance.',
    bgColor: 'bg-red-100 dark:bg-red-900/30',
    iconColor: 'text-red-500',
    serviceType: 'medical',
  },
];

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

export default function SOSPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<ServiceLocation[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [currentService, setCurrentService] = useState<string | null>(null);

  const handleRequest = async (
    title: string,
    serviceType: string | undefined
  ) => {
    if (!serviceType || serviceType === 'medical') {
      toast({
        title: 'SOS Request Sent',
        description: `Your request for "${title}" has been sent. Help is on the way.`,
        variant: serviceType === 'medical' ? 'destructive' : 'default',
      });
      return;
    }

    setIsLoading(true);
    setResults([]);
    setError(null);
    setCurrentService(title);

    try {
      const locations = await findSOSServices(serviceType);
      if (locations && locations.length > 0) {
        setResults(locations);
      } else {
        setError(
          `Could not find any nearby services for "${title}". Please try again or contact emergency services directly.`
        );
      }
    } catch (e) {
      const errorMessage =
        e instanceof Error ? e.message : 'An unknown error occurred.';
      setError(`Failed to find services: ${errorMessage}`);
      console.error(e);
    } finally {
      setIsLoading(false);
    }
  };

  const handleBack = () => {
    setResults([]);
    setError(null);
    setIsLoading(false);
    setCurrentService(null);
  }

  if (isLoading || results.length > 0 || error) {
    return (
        <div className="container mx-auto px-4 py-8 md:py-12">
            <PageHeader
                title={isLoading ? `Searching for ${currentService}...` : currentService || "SOS Results"}
                description={isLoading ? "Please wait while we find help near you." : `Showing nearby ${currentService} services.`}
            >
                <Button onClick={handleBack} variant="outline">Back to SOS</Button>
            </PageHeader>
            {isLoading && (
                <div className="text-center">
                    <LifeBuoy className="mx-auto h-12 w-12 animate-spin text-primary" />
                    <p className="mt-4 text-muted-foreground">Contacting nearby providers...</p>
                </div>
            )}
            {error && (
                <Alert variant="destructive">
                    <AlertTitle>Search Failed</AlertTitle>
                    <AlertDescription>{error}</AlertDescription>
                </Alert>
            )}
            {results && results.length > 0 && (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                    <ScrollArea className="lg:col-span-1 h-[600px]">
                        <div className="space-y-4 pr-4">
                            {results.map((location, index) => (
                                <Card key={index} className="overflow-hidden">
                                    <CardHeader>
                                        <CardTitle>{location.name}</CardTitle>
                                        <CardDescription className="flex items-center gap-1 pt-1">
                                            <MapPin className="h-3 w-3" />
                                            {location.address}
                                        </CardDescription>
                                    </CardHeader>
                                    <CardContent className="grid grid-cols-2 gap-4 text-sm">
                                        <div className="flex items-center gap-2">
                                            <Map className="h-4 w-4 text-muted-foreground" />
                                            <span>{location.distance} km away</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <ChevronRight className="h-4 w-4 text-muted-foreground" />
                                            <span>~{location.estimatedTime} mins</span>
                                        </div>
                                    </CardContent>
                                     <CardFooter className="flex justify-between items-center">
                                        <div className="flex items-center gap-3">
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
                                            {location.phone && (
                                              <a href={`tel:${location.phone}`} className="flex items-center gap-1 text-sm text-primary hover:underline">
                                                <Phone className="h-3 w-3" />
                                                {location.phone}
                                              </a>
                                            )}
                                        </div>
                                        <a
                                            href={`https://www.google.com/maps/search/?api=1&query=${location.latitude},${location.longitude}`}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="flex items-center gap-1 text-sm text-primary hover:underline font-medium"
                                        >
                                            <ExternalLink className="h-4 w-4" />
                                            Maps
                                        </a>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                    </ScrollArea>
                     <div className="lg:col-span-2">
                        <Card className="p-0 overflow-hidden sticky top-20">
                            <MapView locations={results} className="h-[600px]" />
                        </Card>
                    </div>
                </div>
            )}
        </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="SOS Emergency Assistance"
        description="Request immediate help. Your location will be shared with nearby providers."
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
      >
        {sosOptions.map((option) => (
          <motion.div key={option.title} variants={itemVariants}>
            <Card
              className="h-full transform cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              onClick={() => handleRequest(option.title, option.serviceType)}
            >
              <CardHeader className="text-center items-center">
                <div
                  className={`mb-4 flex h-16 w-16 items-center justify-center rounded-full ${option.bgColor}`}
                >
                  <option.icon className={`h-8 w-8 ${option.iconColor}`} />
                </div>
                <CardTitle>{option.title}</CardTitle>
                <CardDescription className="pt-2">
                  {option.description}
                </CardDescription>
              </CardHeader>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
