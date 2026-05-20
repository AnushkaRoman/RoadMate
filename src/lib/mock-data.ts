/**
 * Mock Data for Prototype Demo
 */

export const mockVehicles = [
  {
    id: 'vehicle_001',
    userId: 'user_demo_001',
    name: 'Honda City',
    type: 'car',
    make: 'Honda',
    model: 'City',
    year: 2020,
    registrationNumber: 'MH 12 AB 1234',
    fuelType: 'petrol',
    averageMileage: 15.5,
    insuranceExpiry: new Date('2025-12-31'),
    lastServiceDate: new Date('2024-10-15'),
    nextServiceDue: new Date('2025-04-15'),
    imageUrl: 'https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=400',
    createdAt: new Date('2023-01-15'),
  },
  {
    id: 'vehicle_002',
    userId: 'user_demo_001',
    name: 'Royal Enfield Classic',
    type: 'bike',
    make: 'Royal Enfield',
    model: 'Classic 350',
    year: 2022,
    registrationNumber: 'MH 14 CD 5678',
    fuelType: 'petrol',
    averageMileage: 35.0,
    insuranceExpiry: new Date('2025-08-20'),
    lastServiceDate: new Date('2024-11-01'),
    nextServiceDue: new Date('2025-02-01'),
    imageUrl: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400',
    createdAt: new Date('2022-08-20'),
  },
  {
    id: 'vehicle_003',
    userId: 'user_demo_001',
    name: 'Tata Nexon EV',
    type: 'ev',
    make: 'Tata',
    model: 'Nexon EV',
    year: 2023,
    registrationNumber: 'MH 12 EF 9012',
    fuelType: 'electric',
    averageMileage: 312,
    insuranceExpiry: new Date('2026-03-15'),
    lastServiceDate: new Date('2024-09-10'),
    nextServiceDue: new Date('2025-03-10'),
    imageUrl: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?w=400',
    createdAt: new Date('2023-03-15'),
  },
];

export const mockLogbookEntries = [
  {
    id: 'log_001',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_001',
    vehicleName: 'Honda City',
    date: new Date('2024-11-05'),
    type: 'refuel',
    description: 'Refueled at HP Petrol Pump',
    cost: 1850,
    mileage: 15.2,
    location: 'HP Petrol Pump, Alandi',
  },
  {
    id: 'log_002',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_001',
    vehicleName: 'Honda City',
    date: new Date('2024-10-28'),
    type: 'service',
    description: 'Regular service - Oil change, filter replacement',
    cost: 4500,
    location: 'Honda Service Center, Pune',
  },
  {
    id: 'log_003',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_002',
    vehicleName: 'Royal Enfield Classic',
    date: new Date('2024-11-03'),
    type: 'maintenance',
    description: 'Chain cleaning and lubrication',
    cost: 350,
    location: 'Local Garage',
  },
  {
    id: 'log_004',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_003',
    vehicleName: 'Tata Nexon EV',
    date: new Date('2024-11-04'),
    type: 'charging',
    description: 'Fast charging session',
    cost: 450,
    location: 'Tata Power Charging Station',
  },
  {
    id: 'log_005',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_001',
    vehicleName: 'Honda City',
    date: new Date('2024-10-20'),
    type: 'repair',
    description: 'Brake pad replacement',
    cost: 3200,
    location: 'Honda Service Center, Pune',
  },
];

export const mockReminders = [
  {
    id: 'reminder_001',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_001',
    vehicleName: 'Honda City',
    title: 'Insurance Renewal Due',
    description: 'Renew vehicle insurance before expiry',
    dueDate: new Date('2025-12-25'),
    type: 'insurance',
    status: 'pending',
    priority: 'high',
  },
  {
    id: 'reminder_002',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_001',
    vehicleName: 'Honda City',
    title: 'Service Appointment',
    description: 'Schedule next service at Honda Service Center',
    dueDate: new Date('2025-04-10'),
    type: 'service',
    status: 'pending',
    priority: 'medium',
  },
  {
    id: 'reminder_003',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_002',
    vehicleName: 'Royal Enfield Classic',
    title: 'PUC Certificate Renewal',
    description: 'Get Pollution Under Control certificate',
    dueDate: new Date('2025-01-15'),
    type: 'document',
    status: 'pending',
    priority: 'high',
  },
  {
    id: 'reminder_004',
    userId: 'user_demo_001',
    vehicleId: 'vehicle_003',
    vehicleName: 'Tata Nexon EV',
    title: 'Battery Health Check',
    description: 'Annual battery health checkup',
    dueDate: new Date('2025-03-01'),
    type: 'maintenance',
    status: 'pending',
    priority: 'low',
  },
];

export const mockVendors = [
  {
    id: 'vendor_001',
    name: 'AutoCare Service Center',
    serviceType: ['service', 'repair', 'maintenance'],
    address: 'Shop No 12, Alandi Road, Pune',
    location: { lat: 18.6720, lng: 73.8900 },
    rating: 4.5,
    phone: '+91 9876543210',
    isOpen: true,
    hours: '9:00 AM - 7:00 PM',
  },
  {
    id: 'vendor_002',
    name: 'QuickFix Garage',
    serviceType: ['repair', 'maintenance'],
    address: 'Near HP Petrol Pump, Chovisawadi, Pune',
    location: { lat: 18.6730, lng: 73.8875 },
    rating: 4.2,
    phone: '+91 9876543211',
    isOpen: true,
    hours: '8:00 AM - 8:00 PM',
  },
  {
    id: 'vendor_003',
    name: 'EV Charging Hub',
    serviceType: ['charging'],
    address: 'Alandi-Markal Road, Pune',
    location: { lat: 18.6698, lng: 73.9188 },
    rating: 4.7,
    phone: '+91 9876543212',
    isOpen: true,
    hours: 'Open 24 hours',
  },
];

// Helper functions
export function getMockVehicles(userId: string) {
  return mockVehicles.filter(v => v.userId === userId);
}

export function getMockLogbook(userId: string) {
  return mockLogbookEntries.filter(e => e.userId === userId);
}

export function getMockReminders(userId: string) {
  return mockReminders.filter(r => r.userId === userId);
}

export function getMockVehicleById(vehicleId: string) {
  return mockVehicles.find(v => v.id === vehicleId);
}
