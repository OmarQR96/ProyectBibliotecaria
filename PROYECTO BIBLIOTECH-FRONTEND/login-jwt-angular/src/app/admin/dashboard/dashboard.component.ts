import { Component, OnInit  } from '@angular/core';
import { AdminService, DashboardResponse } from '../admin.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss'
})
export class DashboardComponent  implements OnInit {
  metrics!: DashboardResponse;

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.cargarMetricas();
  }

  cargarMetricas() {
    this.adminService.obtenerDashboard().subscribe(data => {
      this.metrics = data;
    });
  }

}
