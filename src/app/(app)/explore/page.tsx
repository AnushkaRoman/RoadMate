'use client';
import { PageHeader } from "@/components/common/page-header";
import { Card, CardContent } from "@/components/ui/card";
import dynamic from "next/dynamic";
import { Loader2, Compass } from "lucide-react";
import { useEffect, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

// Import the data directly instead of using server actions
type LocationResult = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  availability: string;
  distance: number;
  estimatedTime: number;
  fuelTypes?: string[];
  chargeTypes?: string[];
};

// Mock data - same as in actions.ts
const PETROL_PUMPS: LocationResult[] = [
  {
    name: 'Tuljabhavani Bharat Petroleum & CNG',
    address: 'Talekar Park, Vahile Nagar, Dudulgaon, Maharashtra 412105',
    latitude: 18.6747594,
    longitude: 73.8829554,
    availability: 'Available',
    distance: 1.8,
    estimatedTime: 5,
    fuelTypes: ['Petrol', 'Diesel', 'CNG'],
  },
  {
    name: 'HPCL Chovisawadi',
    address: 'Gat No 117/1, Alandi Moshi Road, Chovisawadi, Pune',
    latitude: 18.673011,
    longitude: 73.8875673,
    availability: 'Available',
    distance: 1.2,
    estimatedTime: 4,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'HPCL Vishweshwar Nagar',
    address: 'Hissa No 1, S No 148, Alandi Devachi, Vishweshwar Nagar',
    latitude: 18.6678569,
    longitude: 73.8905177,
    availability: 'Available',
    distance: 0.9,
    estimatedTime: 3,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'HPCL Gawde Patil Petroleum',
    address: 'Gat No 147, Alandi-Markal Rd, Khed, Dhanore, Pune',
    latitude: 18.6599,
    longitude: 73.9142,
    availability: 'Available',
    distance: 2.5,
    estimatedTime: 7,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'Reliance Petroleum',
    address: 'Survey No. 49, Alandi-Markal Road, Near Vitthal Temple',
    latitude: 18.6722,
    longitude: 73.8998,
    availability: 'Available',
    distance: 1.5,
    estimatedTime: 5,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'Shell Petrol Pump',
    address: 'Old Mumbai-Pune Highway, Alandi Road Junction',
    latitude: 18.6804,
    longitude: 73.8756,
    availability: 'Available',
    distance: 2.2,
    estimatedTime: 6,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'Essar Petrol Pump',
    address: 'Sangvi-Alandi Road, Near Bus Stand',
    latitude: 18.6655,
    longitude: 73.8822,
    availability: 'Available',
    distance: 1.0,
    estimatedTime: 3,
    fuelTypes: ['Petrol', 'Diesel'],
  },
];

const EV_STATIONS: LocationResult[] = [
  {
    name: 'Tata Power EV Charging Station',
    address: 'Alandi Devachi, Near City Mall, Pune',
    latitude: 18.6691,
    longitude: 73.8945,
    availability: 'Available',
    distance: 1.3,
    estimatedTime: 4,
    chargeTypes: ['Type 2', 'CCS', 'CHAdeMO'],
  },
  {
    name: 'Ather Grid Charging Point',
    address: 'Sangvi Road, Commercial Complex, Alandi',
    latitude: 18.6778,
    longitude: 73.8812,
    availability: 'Available',
    distance: 1.9,
    estimatedTime: 6,
    chargeTypes: ['Type 2'],
  },
  {
    name: 'Fortum Charge & Drive',
    address: 'Old Pune-Nashik Highway, Service Road',
    latitude: 18.6623,
    longitude: 73.9021,
    availability: 'Available',
    distance: 2.1,
    estimatedTime: 7,
    chargeTypes: ['Type 2', 'CCS'],
  },
];

const SOS_SERVICES = [
  {
    name: 'Shree Ganesh Auto Garage',
    address: 'Shop No 5, Sant Tukaram Nagar, Alandi Road',
    latitude: 18.6712,
    longitude: 73.8891,
    availability: 'Available',
    distance: 1.4,
    estimatedTime: 5,
  },
  {
    name: 'Vishwakarma Motors',
    address: 'Gat No 245, Near Bus Stop, Alandi Devachi',
    latitude: 18.6745,
    longitude: 73.8956,
    availability: 'Available',
    distance: 1.7,
    estimatedTime: 6,
  },
  {
    name: 'Sai Service Center',
    address: 'Plot No 12, MIDC Area, Bhosari-Alandi Road',
    latitude: 18.6689,
    longitude: 73.8823,
    availability: 'Available',
    distance: 1.1,
    estimatedTime: 4,
  },
  {
    name: 'Quick Fix Auto Repair',
    address: 'Shop 3-4, Market Yard Road, Alandi',
    latitude: 18.6801,
    longitude: 73.8778,
    availability: 'Available',
    distance: 2.3,
    estimatedTime: 7,
  },
  {
    name: 'Mauli Towing Services',
    address: 'Near Police Station, Main Road, Alandi',
    latitude: 18.6658,
    longitude: 73.8912,
    availability: 'Available',
    distance: 0.8,
    estimatedTime: 3,
  },
  {
    name: 'Royal Mechanics Workshop',
    address: 'Survey No 78, Behind Temple, Chovisawadi',
    latitude: 18.6734,
    longitude: 73.8867,
    availability: 'Available',
    distance: 1.5,
    estimatedTime: 5,
  },
  {
    name: 'AutoCare Emergency Services',
    address: 'Pune-Nashik Highway, Service Lane',
    latitude: 18.6778,
    longitude: 73.9034,
    availability: 'Available',
    distance: 2.4,
    estimatedTime: 8,
  },
  {
    name: 'Balaji Roadside Assistance',
    address: 'Near Petrol Pump, Alandi-Markal Road',
    latitude: 18.6612,
    longitude: 73.8889,
    availability: 'Available',
    distance: 1.2,
    estimatedTime: 4,
  },
  {
    name: 'City Crane & Towing',
    address: 'Industrial Area, Alandi MIDC',
    latitude: 18.6823,
    longitude: 73.8745,
    availability: 'Available',
    distance: 2.6,
    estimatedTime: 9,
  },
];


const MapView = dynamic(() => import("@/components/common/map-view"), {
    ssr: false,
    loading: () => (
      <div className="h-[600px] w-full bg-muted rounded-lg flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    ),
  });

export default function ExplorePage() {
    const [locations, setLocations] = useState<LocationResult[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Combine all locations
        const allLocations = [...PETROL_PUMPS, ...EV_STATIONS, ...SOS_SERVICES];
        setLocations(allLocations);
        setIsLoading(false);
    }, []);

  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
      <PageHeader
        title="Explore Surroundings"
        description="Discover points of interest near you."
      />

      <Card>
        <CardContent className="p-0">
            {isLoading ? (
                <div className="h-[600px] w-full bg-muted rounded-lg flex items-center justify-center">
                    <div className="text-center">
                        <Compass className="h-12 w-12 mx-auto text-primary animate-pulse" />
                        <p className="mt-4 text-muted-foreground">Discovering places near you...</p>
                    </div>
                </div>
            ) : (
                <MapView locations={locations} className="h-[600px]" />
            )}
        </CardContent>
      </Card>
    </div>
  );
}
