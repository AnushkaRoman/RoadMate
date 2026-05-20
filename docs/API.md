# RoadMate API Documentation

## Overview

This document provides comprehensive documentation for all API endpoints, Firebase operations, and AI flows used in the RoadMate application.

## Table of Contents

1. [Authentication](#authentication)
2. [Firestore Operations](#firestore-operations)
3. [AI Flows](#ai-flows)
4. [Storage Operations](#storage-operations)
5. [Error Handling](#error-handling)

---

## Authentication

### Firebase Authentication

#### Sign Up with Email/Password

```typescript
import { signUp } from '@/contexts/auth-context';

await signUp(email: string, password: string, displayName: string);
```

**Parameters:**
- `email` (string): User's email address
- `password` (string): User's password (min 6 characters)
- `displayName` (string): User's full name

**Returns:** `Promise<void>`

**Throws:** Error with message on failure

---

#### Sign In with Email/Password

```typescript
import { signIn } from '@/contexts/auth-context';

await signIn(email: string, password: string);
```

**Parameters:**
- `email` (string): User's email address
- `password` (string): User's password

**Returns:** `Promise<void>`

**Throws:** Error with message on failure

---

#### Sign In with Google

```typescript
import { signInWithGoogle } from '@/contexts/auth-context';

await signInWithGoogle();
```

**Returns:** `Promise<void>`

**Throws:** Error with message on failure

---

#### Sign Out

```typescript
import { signOut } from '@/contexts/auth-context';

await signOut();
```

**Returns:** `Promise<void>`

---

#### Reset Password

```typescript
import { resetPassword } from '@/contexts/auth-context';

await resetPassword(email: string);
```

**Parameters:**
- `email` (string): User's email address

**Returns:** `Promise<void>`

---

## Firestore Operations

### Vehicles

#### Get User Vehicles

```typescript
import { getUserVehicles } from '@/lib/firestore';

const vehicles = await getUserVehicles(userId: string);
```

**Parameters:**
- `userId` (string): The authenticated user's ID

**Returns:** `Promise<Vehicle[]>`

**Example Response:**
```typescript
[
  {
    id: "v1",
    userId: "user123",
    name: "Maruti Suzuki Swift",
    type: "4W",
    model: "VXI",
    number: "MH12 AB1234",
    imageUrl: "https://example.com/image.jpg",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
]
```

---

#### Add Vehicle

```typescript
import { addVehicle } from '@/lib/firestore';

const vehicleId = await addVehicle(userId: string, vehicle: Omit<Vehicle, 'id'>);
```

**Parameters:**
- `userId` (string): The authenticated user's ID
- `vehicle` (object): Vehicle data without ID

**Example Request:**
```typescript
await addVehicle("user123", {
  name: "Maruti Suzuki Swift",
  type: "4W",
  model: "VXI",
  number: "MH12 AB1234",
  imageUrl: "https://example.com/image.jpg"
});
```

**Returns:** `Promise<string>` - The new vehicle ID

---

#### Update Vehicle

```typescript
import { updateVehicle } from '@/lib/firestore';

await updateVehicle(vehicleId: string, data: Partial<Vehicle>);
```

**Parameters:**
- `vehicleId` (string): The vehicle document ID
- `data` (object): Partial vehicle data to update

**Example Request:**
```typescript
await updateVehicle("v1", {
  name: "Updated Vehicle Name",
  model: "New Model"
});
```

**Returns:** `Promise<void>`

---

#### Delete Vehicle

```typescript
import { deleteVehicle } from '@/lib/firestore';

await deleteVehicle(vehicleId: string);
```

**Parameters:**
- `vehicleId` (string): The vehicle document ID

**Returns:** `Promise<void>`

---

### Logbook

#### Get User Logbook Entries

```typescript
import { getUserLogbookEntries } from '@/lib/firestore';

const entries = await getUserLogbookEntries(userId: string, vehicleId?: string);
```

**Parameters:**
- `userId` (string): The authenticated user's ID
- `vehicleId` (string, optional): Filter by specific vehicle

**Returns:** `Promise<LogbookEntry[]>`

**Example Response:**
```typescript
[
  {
    id: "l1",
    userId: "user123",
    vehicleId: "v1",
    date: "2024-07-10",
    category: "Fuel",
    description: "Petrol Refill",
    cost: 2500,
    odometer: 45200,
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
]
```

---

#### Add Logbook Entry

```typescript
import { addLogbookEntry } from '@/lib/firestore';

const entryId = await addLogbookEntry(userId: string, entry: Omit<LogbookEntry, 'id'>);
```

**Parameters:**
- `userId` (string): The authenticated user's ID
- `entry` (object): Logbook entry data without ID

**Example Request:**
```typescript
await addLogbookEntry("user123", {
  vehicleId: "v1",
  date: "2024-07-10",
  category: "Fuel",
  description: "Petrol Refill",
  cost: 2500,
  odometer: 45200
});
```

**Returns:** `Promise<string>` - The new entry ID

---

### Reminders

#### Get User Reminders

```typescript
import { getUserReminders } from '@/lib/firestore';

const reminders = await getUserReminders(userId: string);
```

**Parameters:**
- `userId` (string): The authenticated user's ID

**Returns:** `Promise<Reminder[]>`

**Example Response:**
```typescript
[
  {
    id: "r1",
    userId: "user123",
    vehicleId: "v1",
    vehicleName: "Maruti Suzuki Swift",
    type: "Insurance",
    title: "Renew Insurance",
    dueDate: "2024-08-15",
    isOverdue: false,
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
]
```

---

#### Add Reminder

```typescript
import { addReminder } from '@/lib/firestore';

const reminderId = await addReminder(userId: string, reminder: Omit<Reminder, 'id'>);
```

**Parameters:**
- `userId` (string): The authenticated user's ID
- `reminder` (object): Reminder data without ID

**Example Request:**
```typescript
await addReminder("user123", {
  vehicleId: "v1",
  vehicleName: "Maruti Suzuki Swift",
  type: "Insurance",
  title: "Renew Insurance",
  dueDate: "2024-08-15",
  isOverdue: false
});
```

**Returns:** `Promise<string>` - The new reminder ID

---

### SOS Requests

#### Create SOS Request

```typescript
import { createSOSRequest } from '@/lib/firestore';

const requestId = await createSOSRequest(request: Omit<SOSRequest, 'id'>);
```

**Parameters:**
- `request` (object): SOS request data without ID

**Example Request:**
```typescript
await createSOSRequest({
  userId: "user123",
  vehicleId: "v1",
  serviceType: "mechanic",
  location: {
    latitude: 18.674,
    longitude: 73.895,
    address: "Alandi, Pune"
  },
  description: "Car breakdown on highway",
  status: "pending"
});
```

**Returns:** `Promise<string>` - The new request ID

---

#### Update SOS Request

```typescript
import { updateSOSRequest } from '@/lib/firestore';

await updateSOSRequest(requestId: string, data: Partial<SOSRequest>);
```

**Parameters:**
- `requestId` (string): The SOS request ID
- `data` (object): Partial SOS request data to update

**Example Request:**
```typescript
await updateSOSRequest("sos1", {
  status: "accepted",
  vendorId: "vendor123",
  estimatedArrival: "15 minutes"
});
```

**Returns:** `Promise<void>`

---

### Vendors

#### Get Vendors

```typescript
import { getVendors } from '@/lib/firestore';

const vendors = await getVendors(serviceType?: string);
```

**Parameters:**
- `serviceType` (string, optional): Filter by service type

**Returns:** `Promise<Vendor[]>`

**Example Response:**
```typescript
[
  {
    id: "vendor1",
    name: "Star Auto Service",
    email: "star@example.com",
    phone: "+91 9876543210",
    serviceType: ["mechanic", "service"],
    address: "Alandi, Pune",
    location: {
      latitude: 18.675,
      longitude: 73.899
    },
    rating: 5.0,
    reviewCount: 42,
    verified: true,
    status: "approved",
    operatingHours: "Open 24 hours",
    createdAt: Timestamp,
    updatedAt: Timestamp
  }
]
```

---

## AI Flows

### Fuel & Charge Locator

#### Find Fuel and Charging Stations

```typescript
import { findFuelAndCharge } from '@/ai/flows/fuel-charge-locator';

const result = await findFuelAndCharge(input: FindFuelAndChargeInput);
```

**Parameters:**
```typescript
{
  vehicleType: '2W' | '4W' | 'EV',
  currentLocation: string,  // e.g., "Alandi, Pune" or "18.674, 73.895"
  fuelType?: string,        // e.g., "Petrol", "Diesel", "CNG"
  chargeType?: string,      // e.g., "Level 1", "DC Fast Charging"
  rangeNeeded: string,      // Distance in km, e.g., "20"
  serviceType?: string      // e.g., "mechanic", "towing service"
}
```

**Example Request:**
```typescript
const result = await findFuelAndCharge({
  vehicleType: '4W',
  currentLocation: 'Alandi, Pune',
  fuelType: 'Petrol',
  rangeNeeded: '10'
});
```

**Example Response:**
```typescript
{
  locations: [
    {
      name: "HPCL - Gawde Patil Petroleum",
      address: "Alandi-Markal Rd, Pune",
      latitude: 18.675,
      longitude: 73.918,
      availability: "Available",
      distance: 2.1,
      estimatedTime: 6,
      fuelTypes: ["Petrol", "Diesel", "CNG"]
    }
  ],
  optimalRoute: "The fastest route is via Alandi-Markal Rd..."
}
```

**Returns:** `Promise<FindFuelAndChargeOutput>`

---

## Storage Operations

### Upload File

```typescript
import { ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { storage } from '@/lib/firebase';

const uploadFile = async (file: File, path: string): Promise<string> => {
  const storageRef = ref(storage, path);
  const uploadTask = uploadBytesResumable(storageRef, file);
  
  return new Promise((resolve, reject) => {
    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        console.log('Upload is ' + progress + '% done');
      },
      (error) => reject(error),
      async () => {
        const downloadURL = await getDownloadURL(uploadTask.snapshot.ref);
        resolve(downloadURL);
      }
    );
  });
};
```

**Usage:**
```typescript
const imageUrl = await uploadFile(file, `vehicles/${userId}/${vehicleId}/image.jpg`);
```

---

## Error Handling

### Error Types

#### Authentication Errors
- `auth/user-not-found` - No user found with the provided credentials
- `auth/wrong-password` - Invalid password
- `auth/email-already-in-use` - Email is already registered
- `auth/weak-password` - Password is too weak
- `auth/invalid-email` - Invalid email format

#### Firestore Errors
- `permission-denied` - User doesn't have permission to access the resource
- `not-found` - Document or collection doesn't exist
- `already-exists` - Document with the same ID already exists

### Error Handling Pattern

```typescript
try {
  await someOperation();
} catch (error) {
  if (error instanceof Error) {
    console.error('Error:', error.message);
    
    // Show user-friendly message
    toast({
      title: 'Operation failed',
      description: error.message,
      variant: 'destructive'
    });
  }
}
```

---

## Rate Limits

### Firebase Authentication
- Email/Password: 10 requests per second
- Google Sign-In: 100 requests per second

### Firestore
- Read: 10,000 per second
- Write: 10,000 per second
- Delete: 10,000 per second

### Google Genkit AI
- Depends on your Google AI API quota
- Default: 60 requests per minute

---

## Best Practices

1. **Always authenticate requests**: Check user authentication before making Firestore operations
2. **Use pagination**: Implement pagination for large datasets
3. **Cache data**: Use React Query or SWR for client-side caching
4. **Handle errors gracefully**: Always wrap operations in try-catch blocks
5. **Validate input**: Use Zod schemas for input validation
6. **Use transactions**: For operations that modify multiple documents
7. **Optimize queries**: Use indexes for complex queries
8. **Secure storage**: Use Firebase Security Rules to protect user data

---

## Support

For API support:
- Email: api@roadmate.com
- Documentation: https://roadmate.com/docs/api
- Discord: https://discord.gg/roadmate

---

Last Updated: November 2025
