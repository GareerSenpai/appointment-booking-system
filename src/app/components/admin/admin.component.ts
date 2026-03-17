import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';

type AdminTab = 'overview' | 'appointments' | 'slots' | 'users';

@Component({
  selector: 'app-admin',
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent {
  svc = inject(AppointmentService);
  activeTab = signal<AdminTab>('overview');
  apptSearch = '';
  apptStatusFilter = '';
  slotProviderFilter = '';
  slotAvailFilter = '';

  newSlot = {
    providerId: '',
    date: '',
    time: '',
    duration: 60,
    serviceIds: [] as string[]
  };

  get today(): string {
    return new Date().toISOString().split('T')[0];
  }

  readonly tabs = [
    { value: 'overview' as AdminTab,      label: 'Overview',         icon: '📊' },
    { value: 'appointments' as AdminTab,  label: 'Appointments',     icon: '📅' },
    { value: 'slots' as AdminTab,         label: 'Slot Management',  icon: '🕐' },
    { value: 'users' as AdminTab,         label: 'Users',            icon: '👥' },
  ];

  readonly filteredAllAppts = computed(() => {
    const search = this.apptSearch.toLowerCase();
    const status = this.apptStatusFilter;
    return this.svc.appointments().filter(a => {
      const matchSearch = !search ||
        a.userName.toLowerCase().includes(search) ||
        (this.svc.getServiceById(a.serviceId)?.name.toLowerCase().includes(search) ?? false) ||
        (this.svc.getProviderById(a.providerId)?.name.toLowerCase().includes(search) ?? false);
      const matchStatus = !status || a.status === status;
      return matchSearch && matchStatus;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  });

  readonly filteredSlots = computed(() => {
    const prov = this.slotProviderFilter;
    const avail = this.slotAvailFilter;
    return this.svc.slots().filter(s => {
      const matchProv  = !prov  || s.providerId === prov;
      const matchAvail = !avail ||
        (avail === 'available' && s.isAvailable) ||
        (avail === 'taken'     && !s.isAvailable);
      return matchProv && matchAvail;
    }).sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
  });

  canAddSlot(): boolean {
    return !!(this.newSlot.providerId && this.newSlot.date && this.newSlot.time);
  }

  addNewSlot(): void {
    if (!this.canAddSlot()) return;
    this.svc.addSlot({
      providerId:      this.newSlot.providerId,
      date:            this.newSlot.date,
      time:            this.newSlot.time,
      durationMinutes: Number(this.newSlot.duration),
      isAvailable:     true,
      serviceIds:      this.newSlot.serviceIds.length
                         ? this.newSlot.serviceIds
                         : this.svc.services.map(s => s.id)
    });
    this.newSlot = { providerId: '', date: '', time: '', duration: 60, serviceIds: [] };
  }

  deleteSlot(id: string): void {
    this.svc.deleteSlot(id);
  }

  changeStatus(id: string, event: Event): void {
    const val = (event.target as HTMLSelectElement).value as any;
    this.svc.updateAppointmentStatus(id, val);
  }

  getProviderApptCount(providerId: string): number {
    return this.svc.appointments().filter(a => a.providerId === providerId && a.status !== 'cancelled').length;
  }

  getProviderLoadPct(providerId: string): number {
    const max = Math.max(...this.svc.providers.map(p => this.getProviderApptCount(p.id)), 1);
    return (this.getProviderApptCount(providerId) / max) * 100;
  }

  getUserApptCount(userId: string): number {
    return this.svc.appointments().filter(a => a.userId === userId).length;
  }

  getUserSpend(userId: string): number {
    return this.svc.appointments()
      .filter(a => a.userId === userId && a.status === 'completed')
      .reduce((s, a) => s + a.price, 0);
  }

  getDayNum(d: string): string {
    return new Date(d + 'T00:00:00').getDate().toString();
  }

  getMonth(d: string): string {
    return new Date(d + 'T00:00:00').toLocaleDateString('en-US', { month: 'short' });
  }
}
