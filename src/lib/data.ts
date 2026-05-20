import { placeholderImages } from "./placeholder-images.json";

export type Vehicle = {
  id: string;
  name: string;
  type: "2W" | "4W" | "EV";
  model: string;
  number: string;
  imageUrl: string;
  imageHint: string;
};

export type Reminder = {
  id: string;
  vehicleId: string;
  vehicleName: string;
  type: "Insurance" | "PUC" | "Service";
  title: string;
  dueDate: string;
  isOverdue: boolean;
  iconBgColor: string;
};

export type LogbookEntry = {
  id: string;
  date: string;
  category: "Fuel" | "Service" | "Repair" | "Other";
  description: string;
  cost: number;
  odometer: number;
};

export type Service = {
  id: string;
  name: string;
  description: string;
  icon: React.ElementType;
};

export const vehicles: Vehicle[] = [
  {
    id: "v1",
    name: "Maruti Swift",
    type: "4W",
    model: "VXi",
    number: "MH43 AJ5887",
    imageUrl: "/maruti-suzuki-swift.jpg",
    imageHint: "Maruti Swift car",
  },
  {
    id: "v2",
    name: "Honda Activa",
    type: "2W",
    model: "6G",
    number: "MH14 CD5678",
    imageUrl: "/Honda-Activa-6G.jpg",
    imageHint: "Honda Activa 6G scooter",
  },
];

export const reminders: Reminder[] = [
  {
    id: "r1",
    vehicleId: "v1",
    vehicleName: "Maruti Swift",
    type: "Insurance",
    title: "Renew Insurance",
    dueDate: "2024-08-15",
    isOverdue: true,
    iconBgColor: "bg-destructive",
  },
  {
    id: "r2",
    vehicleId: "v2",
    vehicleName: "Honda Activa",
    type: "PUC",
    title: "PUC Certificate Check",
    dueDate: "2024-12-30",
    isOverdue: false,
    iconBgColor: "bg-green-500",
  },
  {
    id: "r3",
    vehicleId: "v1",
    vehicleName: "Maruti Swift",
    type: "Service",
    title: "Periodic Service",
    dueDate: "2024-12-15",
    isOverdue: false,
    iconBgColor: "bg-orange-500",
  },
];

export const logbookEntries: LogbookEntry[] = [
  {
    id: "l1",
    date: "2024-07-10",
    category: "Fuel",
    description: "Petrol Refill",
    cost: 2500,
    odometer: 45200,
  },
  {
    id: "l2",
    date: "2024-07-05",
    category: "Service",
    description: "General Checkup & Oil Change",
    cost: 3500,
    odometer: 45050,
  },
  {
    id: "l3",
    date: "2024-06-28",
    category: "Repair",
    description: "Puncture Repair",
    cost: 250,
    odometer: 44800,
  },
  {
    id: "l4",
    date: "2024-06-20",
    category: "Fuel",
    description: "Petrol Refill",
    cost: 2000,
    odometer: 44300,
  },
];

export const adminStats = {
  totalVendors: 125,
  activeSOSCalls: 3,
  totalBookings: 480,
  revenue: 25600,
};
