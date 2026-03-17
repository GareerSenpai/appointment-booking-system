import { Injectable, signal, computed } from '@angular/core';
import { Appointment, Provider, Service, TimeSlot, User } from '../models/appointment.model';
import {
  MOCK_APPOINTMENTS,
  MOCK_PROVIDERS,
  MOCK_SERVICES,
  MOCK_SLOTS,
  MOCK_USERS
} from '../data/mock-data';

@Injectable({ providedIn: 'root' })
export class AppointmentService {
  private _appointments = signal<Appointment[]>([...MOCK_APPOINTMENTS]);
  private _slots = signal<TimeSlot[]>([...MOCK_SLOTS]);
  private _currentUser = signal<User>(MOCK_USERS[0]);

  readonly appointments = this._appointments.asReadonly();
  readonly slots = this._slots.asReadonly();
  readonly currentUser = this._currentUser.asReadonly();

  readonly providers: Provider[] = MOCK_PROVIDERS;
  readonly services: Service[] = MOCK_SERVICES;
  readonly users: User[] = MOCK_USERS;

  readonly upcomingAppointments = computed(() =>
    this._appointments().filter(a =>
      a.status !== 'cancelled' && a.status !== 'completed' &&
      new Date(a.date + 'T' + a.time) >= new Date()
    ).sort((a, b) => new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime())
  );

  readonly todayAppointments = computed(() => {
    const today = new Date().toISOString().split('T')[0];
    return this._appointments().filter(a => a.date === today && a.status !== 'cancelled')
      .sort((a, b) => a.time.localeCompare(b.time));
  });

  readonly stats = computed(() => {
    const appts = this._appointments();
    const today = new Date().toISOString().split('T')[0];
    return {
      total: appts.length,
      confirmed: appts.filter(a => a.status === 'confirmed').length,
      pending: appts.filter(a => a.status === 'pending').length,
      cancelled: appts.filter(a => a.status === 'cancelled').length,
      completed: appts.filter(a => a.status === 'completed').length,
      todayCount: appts.filter(a => a.date === today).length,
      revenue: appts.filter(a => a.status === 'completed').reduce((s, a) => s + a.price, 0),
    };
  });

  getProviderById(id: string): Provider | undefined {
    return this.providers.find(p => p.id === id);
  }

  getServiceById(id: string): Service | undefined {
    return this.services.find(s => s.id === id);
  }

  getSlotsByProvider(providerId: string, date: string): TimeSlot[] {
    return this._slots().filter(s => s.providerId === providerId && s.date === date);
  }

  getAvailableSlots(providerId: string, date: string): TimeSlot[] {
    return this.getSlotsByProvider(providerId, date).filter(s => s.isAvailable);
  }

  getAppointmentsByUser(userId: string): Appointment[] {
    return this._appointments().filter(a => a.userId === userId);
  }

  getAppointmentsForWeek(startDate: string): Appointment[] {
    const start = new Date(startDate);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    return this._appointments().filter(a => {
      const d = new Date(a.date);
      return d >= start && d <= end && a.status !== 'cancelled';
    }).sort((a, b) => {
      const da = new Date(a.date + 'T' + a.time);
      const db = new Date(b.date + 'T' + b.time);
      return da.getTime() - db.getTime();
    });
  }

  bookAppointment(data: {
    userName: string;
    userEmail: string;
    userPhone: string;
    providerId: string;
    serviceId: string;
    slotId: string;
    date: string;
    time: string;
    durationMinutes: number;
    notes: string;
    price: number;
  }): Appointment {
    const newAppt: Appointment = {
      id: 'a' + Date.now(),
      userId: this._currentUser().id,
      ...data,
      status: 'confirmed',
      createdAt: new Date().toISOString()
    };
    this._appointments.update(list => [...list, newAppt]);
    this._slots.update(list =>
      list.map(s => s.id === data.slotId ? { ...s, isAvailable: false } : s)
    );
    return newAppt;
  }

  cancelAppointment(id: string): void {
    let slotId = '';
    this._appointments.update(list =>
      list.map(a => {
        if (a.id === id) { slotId = a.slotId; return { ...a, status: 'cancelled' as const }; }
        return a;
      })
    );
    if (slotId) {
      this._slots.update(list =>
        list.map(s => s.id === slotId ? { ...s, isAvailable: true } : s)
      );
    }
  }

  rescheduleAppointment(id: string, newSlotId: string, newDate: string, newTime: string): void {
    let oldSlotId = '';
    this._appointments.update(list =>
      list.map(a => {
        if (a.id === id) {
          oldSlotId = a.slotId;
          return { ...a, slotId: newSlotId, date: newDate, time: newTime, status: 'confirmed' as const };
        }
        return a;
      })
    );
    this._slots.update(list =>
      list.map(s => {
        if (s.id === oldSlotId) return { ...s, isAvailable: true };
        if (s.id === newSlotId) return { ...s, isAvailable: false };
        return s;
      })
    );
  }

  updateAppointmentStatus(id: string, status: Appointment['status']): void {
    this._appointments.update(list =>
      list.map(a => a.id === id ? { ...a, status } : a)
    );
  }

  addSlot(slot: Omit<TimeSlot, 'id'>): void {
    const newSlot: TimeSlot = { id: 'sl' + Date.now(), ...slot };
    this._slots.update(list => [...list, newSlot]);
  }

  deleteSlot(id: string): void {
    this._slots.update(list => list.filter(s => s.id !== id));
  }

  toggleSlotAvailability(id: string): void {
    this._slots.update(list =>
      list.map(s => s.id === id ? { ...s, isAvailable: !s.isAvailable } : s)
    );
  }

  switchUser(userId: string): void {
    const user = this.users.find(u => u.id === userId);
    if (user) this._currentUser.set(user);
  }

  formatTime(time: string): string {
    const [h, m] = time.split(':').map(Number);
    const period = h >= 12 ? 'PM' : 'AM';
    const hour = h > 12 ? h - 12 : h === 0 ? 12 : h;
    return `${hour}:${m.toString().padStart(2, '0')} ${period}`;
  }

  formatDate(dateStr: string): string {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  }

  formatDateLong(dateStr: string): string {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  }

  isToday(dateStr: string): boolean {
    return dateStr === new Date().toISOString().split('T')[0];
  }

  isTomorrow(dateStr: string): boolean {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return dateStr === tomorrow.toISOString().split('T')[0];
  }
}
