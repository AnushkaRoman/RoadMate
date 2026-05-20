
"use server";

import { FindFuelFormSchema } from "./schemas";

export type LocationResult = {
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

export type FormState = {
  locations: LocationResult[];
  optimalRoute: string;
  error?: string;
  errors?: {
    [key: string]: string[] | undefined;
  };
};

// Mock petrol pump data near Alandi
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
    latitude: 18.6698535,
    longitude: 73.9188944,
    availability: 'Available',
    distance: 2.3,
    estimatedTime: 7,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'BPCL Ghundare Patil CNG',
    address: 'Alandi-Markal Rd, Alandi, Pune, Maharashtra 412105',
    latitude: 18.6731521,
    longitude: 73.9101024,
    availability: 'Available',
    distance: 2.1,
    estimatedTime: 6,
    fuelTypes: ['Petrol', 'Diesel', 'CNG'],
  },
  {
    name: 'Indian Oil Thakur Vasti',
    address: 'Thakur Vasti, Maharashtra 412105',
    latitude: 18.6837492,
    longitude: 73.9026463,
    availability: 'Available',
    distance: 3.1,
    estimatedTime: 9,
    fuelTypes: ['Petrol', 'Diesel'],
  },
  {
    name: 'BP RAHEE PETROLEUM',
    address: 'SOLUALANDI, Alandi-Markal Rd, Pune, Solu, Maharashtra 412105',
    latitude: 18.666481,
    longitude: 73.940651,
    availability: 'Available',
    distance: 3.5,
    estimatedTime: 10,
    fuelTypes: ['Petrol', 'Diesel', 'CNG'],
  },
];

// Mock EV charging stations
const EV_STATIONS: LocationResult[] = [
  {
    name: 'Tata Power EV Charging Station',
    address: 'Alandi Road, Pune, Maharashtra 412105',
    latitude: 18.6720000,
    longitude: 73.8900000,
    availability: 'Available',
    distance: 1.5,
    estimatedTime: 5,
    chargeTypes: ['DC Fast Charging', 'Level 2'],
  },
  {
    name: 'Ather Grid Charging Point',
    address: 'Near Vishweshwar Nagar, Alandi, Pune',
    latitude: 18.6680000,
    longitude: 73.8920000,
    availability: 'Available',
    distance: 1.0,
    estimatedTime: 3,
    chargeTypes: ['Level 2'],
  },
  {
    name: 'Charge Zone EV Station',
    address: 'Alandi-Markal Road, Pune',
    latitude: 18.6750000,
    longitude: 73.9100000,
    availability: 'Limited',
    distance: 2.5,
    estimatedTime: 8,
    chargeTypes: ['DC Fast Charging', 'Level 2', 'Level 1'],
  },
];

export async function findFuelAndChargeAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const rawFormData = Object.fromEntries(formData.entries());
  const validatedFields = FindFuelFormSchema.safeParse(rawFormData);

  if (!validatedFields.success) {
    return {
      locations: [],
      optimalRoute: "",
      error: "Invalid form data. Please check your inputs.",
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  const { vehicleType, fuelType, chargeType } = validatedFields.data;

  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  try {
    let locations: LocationResult[] = [];
    let optimalRoute = "";

    // Return EV stations for electric vehicles
    if (vehicleType === 'EV' || chargeType) {
      locations = EV_STATIONS;
      optimalRoute = `Optimal route for EV charging: Start at your location → ${locations[0].name} (${locations[0].distance} km) → ${locations[1].name} (${locations[1].distance} km). Total estimated time: ${locations[0].estimatedTime + locations[1].estimatedTime} minutes.`;
    } 
    // Return petrol pumps for fuel vehicles
    else {
      // Filter by fuel type if specified
      if (fuelType) {
        locations = PETROL_PUMPS.filter(pump => 
          pump.fuelTypes?.includes(fuelType)
        );
      } else {
        locations = PETROL_PUMPS;
      }
      
      optimalRoute = `Optimal route for ${fuelType || 'fuel'}: Start at your location → ${locations[0].name} (${locations[0].distance} km) → ${locations[1].name} (${locations[1].distance} km). Total estimated time: ${locations[0].estimatedTime + locations[1].estimatedTime} minutes.`;
    }

    return { 
      locations,
      optimalRoute,
      error: undefined, 
      errors: undefined 
    };
  } catch (error) {
    console.error("Error finding locations:", error);
    return {
      locations: [],
      optimalRoute: "",
      error: "Failed to find locations. Please try again.",
    };
  }
}

// Helper functions for explore page
export async function getAllNearbyLocations(): Promise<LocationResult[]> {
  // Combine all available locations
  return [...PETROL_PUMPS, ...EV_STATIONS];
}

