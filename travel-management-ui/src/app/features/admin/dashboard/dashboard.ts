import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { AdminService } from '../../../core/services/admin.service';

@Component({
  selector: 'app-admin-dashboard',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.css'
})

export class AdminDashboard {

  dashboard: any;

  constructor(
    private adminService: AdminService
  ) {

    this.loadDashboard();

  }

  loadDashboard() {

    this.adminService
      .getDashboardStats()

      .subscribe({

        next: (res) => {

          console.log(res);

          this.dashboard = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}