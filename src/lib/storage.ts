import { Vehicle, Reminder, LogbookEntry } from "./data";

const STORAGE_KEYS = {
  VEHICLES: "roadmate_vehicles",
  REMINDERS: "roadmate_reminders",
  LOGBOOK: "roadmate_logbook",
  USER_TYPE: "roadmate_user_type",
} as const;

// Vehicles Storage
export function getVehicles(): Vehicle[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.VEHICLES);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading vehicles from localStorage:", error);
    return [];
  }
}

export function saveVehicles(vehicles: Vehicle[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.VEHICLES, JSON.stringify(vehicles));
  } catch (error) {
    console.error("Error saving vehicles to localStorage:", error);
  }
}

export function addVehicle(vehicle: Vehicle): void {
  const vehicles = getVehicles();
  vehicles.push(vehicle);
  saveVehicles(vehicles);
}

export function updateVehicle(id: string, updates: Partial<Vehicle>): void {
  const vehicles = getVehicles();
  const index = vehicles.findIndex((v) => v.id === id);
  if (index !== -1) {
    vehicles[index] = { ...vehicles[index], ...updates };
    saveVehicles(vehicles);
  }
}

export function deleteVehicle(id: string): void {
  const vehicles = getVehicles();
  const filtered = vehicles.filter((v) => v.id !== id);
  saveVehicles(filtered);
}

export function getVehicleById(id: string): Vehicle | undefined {
  const vehicles = getVehicles();
  return vehicles.find((v) => v.id === id);
}

// Reminders Storage
export function getReminders(): Reminder[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.REMINDERS);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading reminders from localStorage:", error);
    return [];
  }
}

export function saveReminders(reminders: Reminder[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.REMINDERS, JSON.stringify(reminders));
  } catch (error) {
    console.error("Error saving reminders to localStorage:", error);
  }
}

export function addReminder(reminder: Reminder): void {
  const reminders = getReminders();
  reminders.push(reminder);
  saveReminders(reminders);
}

export function updateReminder(id: string, updates: Partial<Reminder>): void {
  const reminders = getReminders();
  const index = reminders.findIndex((r) => r.id === id);
  if (index !== -1) {
    reminders[index] = { ...reminders[index], ...updates };
    saveReminders(reminders);
  }
}

export function deleteReminder(id: string): void {
  const reminders = getReminders();
  const filtered = reminders.filter((r) => r.id !== id);
  saveReminders(filtered);
}

export function getOverdueReminders(): Reminder[] {
  const reminders = getReminders();
  return reminders.filter((r) => r.isOverdue);
}

// Logbook Storage
export function getLogbookEntries(): LogbookEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.LOGBOOK);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error("Error reading logbook from localStorage:", error);
    return [];
  }
}

export function saveLogbookEntries(entries: LogbookEntry[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.LOGBOOK, JSON.stringify(entries));
  } catch (error) {
    console.error("Error saving logbook to localStorage:", error);
  }
}

export function addLogbookEntry(entry: LogbookEntry): void {
  const entries = getLogbookEntries();
  entries.push(entry);
  saveLogbookEntries(entries);
}

export function updateLogbookEntry(id: string, updates: Partial<LogbookEntry>): void {
  const entries = getLogbookEntries();
  const index = entries.findIndex((e) => e.id === id);
  if (index !== -1) {
    entries[index] = { ...entries[index], ...updates };
    saveLogbookEntries(entries);
  }
}

export function deleteLogbookEntry(id: string): void {
  const entries = getLogbookEntries();
  const filtered = entries.filter((e) => e.id !== id);
  saveLogbookEntries(filtered);
}

// User Type Storage
export type UserType = "user" | "mechanic" | "admin";

export function getUserType(): UserType {
  if (typeof window === "undefined") return "user";
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.USER_TYPE);
    return (stored as UserType) || "user";
  } catch (error) {
    console.error("Error reading user type from localStorage:", error);
    return "user";
  }
}

export function setUserType(type: UserType): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEYS.USER_TYPE, type);
  } catch (error) {
    console.error("Error saving user type to localStorage:", error);
  }
}

// Initialize data with defaults if empty
export function initializeStorage(
  defaultVehicles: Vehicle[],
  defaultReminders: Reminder[],
  defaultLogbook: LogbookEntry[]
): void {
  if (getVehicles().length === 0) {
    saveVehicles(defaultVehicles);
  }
  if (getReminders().length === 0) {
    saveReminders(defaultReminders);
  }
  if (getLogbookEntries().length === 0) {
    saveLogbookEntries(defaultLogbook);
  }
}
