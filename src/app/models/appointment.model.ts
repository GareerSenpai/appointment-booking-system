export interface Provider {
  id: string;
  name: string;
  specialty: string;
  bio: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: string;
}

export interface Service {
  id: string;
  name: string;
  category: string;
  duration: number; // minutes
  price: number;
  description: string;
  icon: string;
  color: string;
}

export interface TimeSlot {
  id: string;
  providerId: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM (24h)
  durationMinutes: number;
  isAvailable: boolean;
  serviceIds: string[];
}

export interface Appointment {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  providerId: string;
  serviceId: string;
  slotId: string;
  date: string;
  time: string;
  durationMinutes: number;
  status: 'confirmed' | 'pending' | 'cancelled' | 'completed';
  notes: string;
  price: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'user' | 'admin';
}

export type AppointmentStatus = 'confirmed' | 'pending' | 'cancelled' | 'completed';
