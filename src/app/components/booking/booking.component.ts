import { Component, inject, signal, computed } from "@angular/core";
import { RouterLink } from "@angular/router";
import { FormsModule } from "@angular/forms";
import { AppointmentService } from "../../services/appointment.service";
import {
  Service,
  Provider,
  TimeSlot,
  Appointment,
} from "../../models/appointment.model";

type Step = 1 | 2 | 3 | 4 | 5;

@Component({
  selector: "app-booking",
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: "./booking.component.html",
  styleUrls: ["./booking.component.css"],
})
export class BookingComponent {
  svc = inject(AppointmentService);

  step = signal<Step>(1);
  selectedService = signal<Service | null>(null);
  selectedProvider = signal<Provider | null>(null);
  selectedDate = signal<string>("");
  selectedSlot = signal<TimeSlot | null>(null);
  bookedAppointment = signal<Appointment | null>(null);
  filterCat = signal<string>("All");

  form = {
    name: signal(""),
    email: signal(""),
    phone: signal(""),
    notes: signal(""),
  };

  readonly stepLabels = ["Service", "Provider", "Date & Time", "Confirm"];

  readonly categories = computed(() => {
    const cats = [...new Set(this.svc.services.map((s) => s.category))];
    return ["All", ...cats];
  });

  readonly filteredServices = computed(() => {
    const cat = this.filterCat();
    if (cat === "All") return this.svc.services;
    return this.svc.services.filter((s) => s.category === cat);
  });

  readonly filteredProviders = computed(() => {
    const svc = this.selectedService();
    if (!svc) return this.svc.providers;
    return this.svc.providers.filter((p) => {
      const slots = this.svc
        .slots()
        .filter((s) => s.providerId === p.id && s.serviceIds.includes(svc.id));
      return slots.length > 0;
    });
  });

  readonly availableDates = computed(() => {
    const provider = this.selectedProvider();
    if (!provider) return [];
    const dates = [
      ...new Set(
        this.svc
          .slots()
          .filter((s) => s.providerId === provider.id)
          .map((s) => s.date),
      ),
    ].sort();
    return dates.slice(0, 14);
  });

  readonly slotsForDate = computed(() => {
    const provider = this.selectedProvider();
    const date = this.selectedDate();
    const service = this.selectedService();
    if (!provider || !date) return [];
    return this.svc
      .slots()
      .filter(
        (s) =>
          s.providerId === provider.id &&
          s.date === date &&
          (!service || s.serviceIds.includes(service.id)),
      )
      .sort((a, b) => a.time.localeCompare(b.time));
  });

  readonly formValid = computed(() => {
    return !!(
      this.form.name().trim() &&
      this.form.email().trim() &&
      this.form.phone().trim()
    );
  });

  selectService(s: Service) {
    this.selectedService.set(s);
  }
  selectProvider(p: Provider) {
    this.selectedProvider.set(p);
    this.selectedDate.set("");
    this.selectedSlot.set(null);
  }
  selectSlot(s: TimeSlot) {
    if (s.isAvailable) this.selectedSlot.set(s);
  }

  nextStep() {
    if (this.step() < 5) this.step.update((s) => (s + 1) as Step);
  }

  prevStep() {
    if (this.step() > 1) this.step.update((s) => (s - 1) as Step);
  }

  confirmBooking() {
    const service = this.selectedService()!;
    const provider = this.selectedProvider()!;
    const slot = this.selectedSlot()!;
    const user = this.svc.currentUser();

    const appt = this.svc.bookAppointment({
      userName: this.form.name() || user.name,
      userEmail: this.form.email() || user.email,
      userPhone: this.form.phone() || user.phone,
      providerId: provider.id,
      serviceId: service.id,
      slotId: slot.id,
      date: slot.date,
      time: slot.time,
      durationMinutes: service.duration,
      notes: this.form.notes(),
      price: service.price,
    });

    this.bookedAppointment.set(appt);
    this.step.set(5);
  }

  resetBooking() {
    this.step.set(1);
    this.selectedService.set(null);
    this.selectedProvider.set(null);
    this.selectedDate.set("");
    this.selectedSlot.set(null);
    this.bookedAppointment.set(null);
    this.form = {
      name: signal(""),
      email: signal(""),
      phone: signal(""),
      notes: signal(""),
    };
  }

  getDayName(d: string): string {
    return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
      weekday: "short",
    });
  }

  getDayNum(d: string): string {
    return new Date(d + "T00:00:00").getDate().toString();
  }

  getMonth(d: string): string {
    return new Date(d + "T00:00:00").toLocaleDateString("en-US", {
      month: "short",
    });
  }
}
