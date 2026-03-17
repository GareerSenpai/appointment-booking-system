import { Component, inject, signal, computed } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { AppointmentService } from "../../services/appointment.service";
import { Appointment } from "../../models/appointment.model";

type ViewMode = "day" | "week";

@Component({
  selector: "app-schedule",
  standalone: true,
  imports: [RouterLink, FormsModule],
  templateUrl: "./schedule.component.html",
  styleUrls: ["./schedule.component.css"],
})
export class ScheduleComponent {
  svc = inject(AppointmentService);

  viewMode = signal<ViewMode>("week");
  selectedAppt = signal<Appointment | null>(null);
  providerFilter = "";
  currentDate = signal(new Date().toISOString().split("T")[0]);

  readonly hours = Array.from({ length: 13 }, (_, i) => i + 7); // 7 AM – 7 PM

  readonly visibleProviders = computed(() => {
    if (this.providerFilter)
      return this.svc.providers.filter((p) => p.id === this.providerFilter);
    return this.svc.providers;
  });

  readonly navTitle = computed(() => {
    const d = new Date(this.currentDate() + "T00:00:00");
    if (this.viewMode() === "day") {
      return d.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
    const end = new Date(d);
    end.setDate(d.getDate() + 6);
    return `${d.toLocaleDateString("en-US", { month: "short", day: "numeric" })} – ${end.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`;
  });

  readonly weekDays = computed(() => {
    const start = new Date(this.currentDate() + "T00:00:00");
    const dow = start.getDay();
    const monday = new Date(start);
    monday.setDate(start.getDate() - (dow === 0 ? 6 : dow - 1));
    return Array.from({ length: 7 }, (_, i) => {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      const ds = d.toISOString().split("T")[0];
      return {
        date: ds,
        name: d.toLocaleDateString("en-US", { weekday: "short" }),
        num: d.getDate().toString(),
      };
    });
  });

  readonly dayAppointments = computed(() => {
    const pf = this.providerFilter;
    return this.svc
      .appointments()
      .filter(
        (a) =>
          a.date === this.currentDate() &&
          a.status !== "cancelled" &&
          (!pf || a.providerId === pf),
      );
  });

  readonly weekAppointments = computed(() => {
    const days = this.weekDays().map((d) => d.date);
    const pf = this.providerFilter;
    return this.svc
      .appointments()
      .filter(
        (a) =>
          days.includes(a.date) &&
          a.status !== "cancelled" &&
          (!pf || a.providerId === pf),
      );
  });

  readonly confirmedCount = computed(
    () => this.dayAppointments().filter((a) => a.status === "confirmed").length,
  );
  readonly dayRevenue = computed(() =>
    this.dayAppointments().reduce((s, a) => s + a.price, 0),
  );
  readonly weekConfirmed = computed(
    () =>
      this.weekAppointments().filter((a) => a.status === "confirmed").length,
  );
  readonly weekRevenue = computed(() =>
    this.weekAppointments().reduce((s, a) => s + a.price, 0),
  );

  readonly availableSlotsCount = computed(() => {
    const pf = this.providerFilter;
    return this.svc
      .slots()
      .filter(
        (s) =>
          s.date === this.currentDate() &&
          s.isAvailable &&
          (!pf || s.providerId === pf),
      ).length;
  });

  getApptAt(providerId: string, hour: number): Appointment | null {
    return (
      this.svc
        .appointments()
        .find(
          (a) =>
            a.providerId === providerId &&
            a.date === this.currentDate() &&
            parseInt(a.time.split(":")[0]) === hour &&
            a.status !== "cancelled",
        ) ?? null
    );
  }

  getSlotAt(providerId: string, hour: number): boolean {
    return this.svc
      .slots()
      .some(
        (s) =>
          s.providerId === providerId &&
          s.date === this.currentDate() &&
          parseInt(s.time.split(":")[0]) === hour,
      );
  }

  getApptsDayHour(date: string, hour: number): Appointment[] {
    const pf = this.providerFilter;
    return this.svc
      .appointments()
      .filter(
        (a) =>
          a.date === date &&
          parseInt(a.time.split(":")[0]) === hour &&
          a.status !== "cancelled" &&
          (!pf || a.providerId === pf),
      );
  }

  getBlockHeight(appt: Appointment): number {
    return Math.max((appt.durationMinutes / 60) * 60, 56);
  }

  navigate(dir: -1 | 1): void {
    const d = new Date(this.currentDate() + "T00:00:00");
    d.setDate(d.getDate() + (this.viewMode() === "day" ? dir : dir * 7));
    this.currentDate.set(d.toLocaleDateString("en-CA"));
  }

  goToToday(): void {
    this.currentDate.set(new Date().toISOString().split("T")[0]);
  }

  isCurrentHour(hour: number): boolean {
    return (
      this.svc.isToday(this.currentDate()) && new Date().getHours() === hour
    );
  }

  formatHour(hour: number): string {
    const period = hour >= 12 ? "PM" : "AM";
    const h = hour > 12 ? hour - 12 : hour;
    return `${h}:00 ${period}`;
  }
}
