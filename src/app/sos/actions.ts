"use server";

export type ServiceLocation = {
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  availability: string;
  distance: number;
  estimatedTime: number;
  serviceType: string;
  phone?: string;
  rating?: number;
};

// Mock service providers near Alandi
const MECHANICS: ServiceLocation[] = [
  {
    name: 'Quick Fix Auto Garage',
    address: 'Shop No. 5, Alandi Road, Pune, Maharashtra 412105',
    latitude: 18.6720000,
    longitude: 73.8900000,
    availability: 'Available',
    distance: 1.2,
    estimatedTime: 5,
    serviceType: 'mechanic',
    phone: '+91 98765 43210',
    rating: 4.5,
  },
  {
    name: 'Roadside Repair Services',
    address: 'Near Chovisawadi, Alandi, Pune',
    latitude: 18.6750000,
    longitude: 73.8920000,
    availability: 'Available',
    distance: 1.8,
    estimatedTime: 7,
    serviceType: 'mechanic',
    phone: '+91 98765 43211',
    rating: 4.2,
  },
  {
    name: 'Express Auto Care',
    address: 'Vishweshwar Nagar, Alandi, Pune',
    latitude: 18.6680000,
    longitude: 73.8880000,
    availability: 'Busy',
    distance: 0.8,
    estimatedTime: 3,
    serviceType: 'mechanic',
    phone: '+91 98765 43212',
    rating: 4.8,
  },
];

const TOWING_SERVICES: ServiceLocation[] = [
  {
    name: '24/7 Towing Services',
    address: 'Alandi-Markal Road, Pune, Maharashtra 412105',
    latitude: 18.6700000,
    longitude: 73.9000000,
    availability: 'Available',
    distance: 2.1,
    estimatedTime: 8,
    serviceType: 'towing',
    phone: '+91 98765 43220',
    rating: 4.3,
  },
  {
    name: 'City Tow & Recovery',
    address: 'Near Thakur Vasti, Alandi, Pune',
    latitude: 18.6850000,
    longitude: 73.9050000,
    availability: 'Available',
    distance: 3.2,
    estimatedTime: 12,
    serviceType: 'towing',
    phone: '+91 98765 43221',
    rating: 4.0,
  },
];

const PUNCTURE_REPAIR: ServiceLocation[] = [
  {
    name: 'Fast Puncture Fix',
    address: 'Main Road, Alandi, Pune',
    latitude: 18.6730000,
    longitude: 73.8910000,
    availability: 'Available',
    distance: 1.0,
    estimatedTime: 4,
    serviceType: 'puncture',
    phone: '+91 98765 43230',
    rating: 4.6,
  },
  {
    name: 'Roadside Tire Services',
    address: 'Chovisawadi Circle, Alandi, Pune',
    latitude: 18.6740000,
    longitude: 73.8890000,
    availability: 'Available',
    distance: 1.3,
    estimatedTime: 5,
    serviceType: 'puncture',
    phone: '+91 98765 43231',
    rating: 4.4,
  },
  {
    name: 'Quick Tire Repair',
    address: 'Vishweshwar Nagar, Alandi',
    latitude: 18.6670000,
    longitude: 73.8900000,
    availability: 'Available',
    distance: 0.7,
    estimatedTime: 3,
    serviceType: 'puncture',
    phone: '+91 98765 43232',
    rating: 4.7,
  },
];

export async function findSOSServices(serviceType: string): Promise<ServiceLocation[]> {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, 800));

  switch (serviceType.toLowerCase()) {
    case 'mechanic':
      return MECHANICS;
    case 'towing service':
    case 'towing':
      return TOWING_SERVICES;
    case 'puncture repair':
    case 'puncture':
      return PUNCTURE_REPAIR;
    default:
      return [...MECHANICS, ...TOWING_SERVICES, ...PUNCTURE_REPAIR];
  }
}

// Helper to get all SOS services for explore page
export async function getAllSOSServices(): Promise<ServiceLocation[]> {
  return [...MECHANICS, ...TOWING_SERVICES, ...PUNCTURE_REPAIR];
}
