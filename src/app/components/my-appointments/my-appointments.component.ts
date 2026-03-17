import { Component, inject, signal, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { Appointment } from '../../models/appointment.model';

@Component({
  selector: 'app-my-appointments',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './my-appointments.component.html',
  styleUrls: ['./my-appointments.component.css']
})
export class MyAppointmentsComponent {
  svc = inject(AppointmentService);

  activeFilter = signal('all');
  reschedulingAppt = signal<Appointment | null>(null);
  cancellingId = signal<string | null>(null);
  newDate = '';
  newSlot = '';

  readonly filters = [
    { label: 'All', value: 'all' },
    { label: 'Upcoming', value: 'upcoming' },
    { label: 'Confirmed', value: 'confirmed' },
    { label: 'Pending', value: 'pending' },
    { label: 'Completed', value: 'completed' },
    { label: 'Cancelled', value: 'cancelled' },
  ];

  readonly filteredAppts = computed(() => {
    const all = this.svc.getAppointmentsByUser(this.svc.currentUser().id);
    const f = this.activeFilter();
    if (f === 'all') return all.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    if (f === 'upcoming') return all
      .filter(a => ['confirmed', 'pending'].includes(a.status) && new Date(a.date) >= new Date())
      .sort((a, b) => new Date(a.date + 'T' + a.time).getTime() - new Date(b.date + 'T' + b.time).getTime());
    return all.filter(a => a.status === f)
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  });

  readonly reschedDates = computed(() => {
    const appt = this.reschedulingAppt();
    if (!appt) return [];
    return [...new Set(
      this.svc.slots()
        .filter(s => s.providerId === appt.providerId && s.isAvailable)
        .map(s => s.date)
    )].sort();
  });

  readonly reschedSlots = computed(() => {
    const appt = this.reschedulingAppt();
    if (!appt || !this.newDate) return [];
    return this.svc.slots()
      .filter(s => s.providerId === appt.providerId && s.date === this.newDate)
      .sort((a, b) => a.time.localeCompare(b.time));
  });

  getCount(filter: string): number {
    const all = this.svc.getAppointmentsByUser(this.svc.currentUser().id);
    if (filter === 'all') return all.length;
    if (filter === 'upcoming') return all.filter(a => ['confirmed', 'pending'].includes(a.status) && new Date(a.date) >= new Date()).length;
    return all.filter(a => a.status === filter).length;
  }

  openReschedule(appt: Appointment) {
    this.reschedulingAppt.set(appt);
    this.newDate = '';
    this.newSlot = '';
  }

  closeReschedule() { this.reschedulingAppt.set(null); }

  doReschedule() {
    const appt = this.reschedulingAppt();
    if (!appt || !this.newSlot) return;
    const slot = this.svc.slots().find(s => s.id === this.newSlot);
    if (!slot) return;
    this.svc.rescheduleAppointment(appt.id, slot.id, slot.date, slot.time);
    this.closeReschedule();
  }

  confirmCancel(id: string) { this.cancellingId.set(id); }

  doCancel() {
    const id = this.cancellingId();
    if (id) this.svc.cancelAppointment(id);
    this.cancellingId.set(null);
  }

  getDayName(d: string): string { return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short' }); }
  getDayNum(d: string): string { return new Date(d + 'T00:00:00').getDate().toString(); }
  getMonth(d: string): string { return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' }); }
}
