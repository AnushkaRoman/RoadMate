import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  limit,
  Timestamp,
  serverTimestamp,
} from 'firebase/firestore';
import { db } from '@/lib/firebase';
import type { Vehicle, LogbookEntry, Reminder } from '@/lib/data';

// ============================================================================
// VEHICLES
// ============================================================================

export async function getUserVehicles(userId: string): Promise<Vehicle[]> {
  try {
    const vehiclesRef = collection(db, 'vehicles');
    const q = query(vehiclesRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Vehicle[];
  } catch (error) {
    console.error('Error fetching vehicles:', error);
    throw error;
  }
}

export async function getVehicle(vehicleId: string): Promise<Vehicle | null> {
  try {
    const vehicleDoc = await getDoc(doc(db, 'vehicles', vehicleId));
    
    if (!vehicleDoc.exists()) {
      return null;
    }
    
    return {
      id: vehicleDoc.id,
      ...vehicleDoc.data(),
    } as Vehicle;
  } catch (error) {
    console.error('Error fetching vehicle:', error);
    throw error;
  }
}

export async function addVehicle(userId: string, vehicle: Omit<Vehicle, 'id'>): Promise<string> {
  try {
    const vehicleData = {
      ...vehicle,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'vehicles'), vehicleData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding vehicle:', error);
    throw error;
  }
}

export async function updateVehicle(vehicleId: string, data: Partial<Vehicle>): Promise<void> {
  try {
    await updateDoc(doc(db, 'vehicles', vehicleId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating vehicle:', error);
    throw error;
  }
}

export async function deleteVehicle(vehicleId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'vehicles', vehicleId));
  } catch (error) {
    console.error('Error deleting vehicle:', error);
    throw error;
  }
}

// ============================================================================
// LOGBOOK
// ============================================================================

export async function getUserLogbookEntries(
  userId: string,
  vehicleId?: string
): Promise<LogbookEntry[]> {
  try {
    const logbookRef = collection(db, 'logbook');
    let q = query(logbookRef, where('userId', '==', userId), orderBy('date', 'desc'));
    
    if (vehicleId) {
      q = query(logbookRef, where('userId', '==', userId), where('vehicleId', '==', vehicleId), orderBy('date', 'desc'));
    }
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as LogbookEntry[];
  } catch (error) {
    console.error('Error fetching logbook entries:', error);
    throw error;
  }
}

export async function addLogbookEntry(
  userId: string,
  entry: Omit<LogbookEntry, 'id'>
): Promise<string> {
  try {
    const entryData = {
      ...entry,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'logbook'), entryData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding logbook entry:', error);
    throw error;
  }
}

export async function updateLogbookEntry(
  entryId: string,
  data: Partial<LogbookEntry>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'logbook', entryId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating logbook entry:', error);
    throw error;
  }
}

export async function deleteLogbookEntry(entryId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'logbook', entryId));
  } catch (error) {
    console.error('Error deleting logbook entry:', error);
    throw error;
  }
}

// ============================================================================
// REMINDERS
// ============================================================================

export async function getUserReminders(userId: string): Promise<Reminder[]> {
  try {
    const remindersRef = collection(db, 'reminders');
    const q = query(remindersRef, where('userId', '==', userId), orderBy('dueDate', 'asc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Reminder[];
  } catch (error) {
    console.error('Error fetching reminders:', error);
    throw error;
  }
}

export async function addReminder(
  userId: string,
  reminder: Omit<Reminder, 'id'>
): Promise<string> {
  try {
    const reminderData = {
      ...reminder,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'reminders'), reminderData);
    return docRef.id;
  } catch (error) {
    console.error('Error adding reminder:', error);
    throw error;
  }
}

export async function updateReminder(
  reminderId: string,
  data: Partial<Reminder>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'reminders', reminderId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating reminder:', error);
    throw error;
  }
}

export async function deleteReminder(reminderId: string): Promise<void> {
  try {
    await deleteDoc(doc(db, 'reminders', reminderId));
  } catch (error) {
    console.error('Error deleting reminder:', error);
    throw error;
  }
}

// ============================================================================
// SOS REQUESTS
// ============================================================================

export type SOSRequest = {
  id?: string;
  userId: string;
  vehicleId: string;
  serviceType: 'mechanic' | 'towing' | 'puncture' | 'medical';
  location: {
    latitude: number;
    longitude: number;
    address: string;
  };
  status: 'pending' | 'accepted' | 'in-progress' | 'completed' | 'cancelled';
  description: string;
  vendorId?: string;
  estimatedArrival?: string;
  createdAt?: any;
  updatedAt?: any;
};

export async function createSOSRequest(request: Omit<SOSRequest, 'id'>): Promise<string> {
  try {
    const requestData = {
      ...request,
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'sosRequests'), requestData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating SOS request:', error);
    throw error;
  }
}

export async function getSOSRequests(userId: string): Promise<SOSRequest[]> {
  try {
    const sosRef = collection(db, 'sosRequests');
    const q = query(sosRef, where('userId', '==', userId), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as SOSRequest[];
  } catch (error) {
    console.error('Error fetching SOS requests:', error);
    throw error;
  }
}

export async function updateSOSRequest(
  requestId: string,
  data: Partial<SOSRequest>
): Promise<void> {
  try {
    await updateDoc(doc(db, 'sosRequests', requestId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating SOS request:', error);
    throw error;
  }
}

// ============================================================================
// VENDORS
// ============================================================================

export type Vendor = {
  id?: string;
  name: string;
  email: string;
  phone: string;
  serviceType: string[];
  address: string;
  location: {
    latitude: number;
    longitude: number;
  };
  rating: number;
  reviewCount: number;
  verified: boolean;
  status: 'pending' | 'approved' | 'rejected' | 'suspended';
  operatingHours: string;
  createdAt?: any;
  updatedAt?: any;
};

export async function createVendor(vendor: Omit<Vendor, 'id'>): Promise<string> {
  try {
    const vendorData = {
      ...vendor,
      status: 'pending',
      verified: false,
      rating: 0,
      reviewCount: 0,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };
    
    const docRef = await addDoc(collection(db, 'vendors'), vendorData);
    return docRef.id;
  } catch (error) {
    console.error('Error creating vendor:', error);
    throw error;
  }
}

export async function getVendors(serviceType?: string): Promise<Vendor[]> {
  try {
    const vendorsRef = collection(db, 'vendors');
    let q = query(vendorsRef, where('status', '==', 'approved'));
    
    if (serviceType) {
      q = query(vendorsRef, where('status', '==', 'approved'), where('serviceType', 'array-contains', serviceType));
    }
    
    const snapshot = await getDocs(q);
    
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Vendor[];
  } catch (error) {
    console.error('Error fetching vendors:', error);
    throw error;
  }
}

export async function updateVendor(vendorId: string, data: Partial<Vendor>): Promise<void> {
  try {
    await updateDoc(doc(db, 'vendors', vendorId), {
      ...data,
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error('Error updating vendor:', error);
    throw error;
  }
}

// ============================================================================
// PETROL PUMPS
// ============================================================================

export type PetrolPump = {
  id: string;
  name: string;
  address: string;
  location: {
    lat: number;
    lng: number;
  };
  rating: number;
  isOpen: boolean;
  hours: string;
  type: string;
  services: string[];
  amenities: string[];
  phone?: string;
  distance?: number;
  createdAt?: any;
  updatedAt?: any;
};

/**
 * Get all petrol pumps from Firestore
 */
export async function getAllPetrolPumps(): Promise<PetrolPump[]> {
  try {
    const pumpsRef = collection(db, 'petrol_pumps');
    const snapshot = await getDocs(pumpsRef);
    
    return snapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate() || new Date(),
      updatedAt: doc.data().updatedAt?.toDate() || new Date(),
    })) as PetrolPump[];
  } catch (error) {
    console.error('Error fetching petrol pumps:', error);
    throw error;
  }
}

/**
 * Get petrol pumps near a specific location
 * Note: This is a simplified version. For production, use Firestore GeoQueries
 * or a service like Google Places API for accurate distance-based filtering
 */
export async function getNearbyPetrolPumps(
  lat: number,
  lng: number,
  radiusKm: number = 10
): Promise<PetrolPump[]> {
  try {
    const allPumps = await getAllPetrolPumps();
    
    // Calculate distance and filter
    const pumpsWithDistance = allPumps.map(pump => {
      const distance = calculateDistance(
        lat,
        lng,
        pump.location.lat,
        pump.location.lng
      );
      return { ...pump, distance };
    });
    
    // Filter by radius and sort by distance
    return pumpsWithDistance
      .filter(pump => pump.distance <= radiusKm)
      .sort((a, b) => a.distance - b.distance);
  } catch (error) {
    console.error('Error fetching nearby petrol pumps:', error);
    throw error;
  }
}

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in kilometers
 */
function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371; // Earth's radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180);
}

