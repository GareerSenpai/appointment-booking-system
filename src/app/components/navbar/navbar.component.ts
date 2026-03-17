import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  svc = inject(AppointmentService);
  mobileOpen = signal(false);

  switchUser(event: Event) {
    const userId = (event.target as HTMLSelectElement).value;
    this.svc.switchUser(userId);
  }
}
