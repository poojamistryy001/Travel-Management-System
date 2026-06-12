import { Component } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { ToastrService } from 'ngx-toastr';

import { TravelService } from '../../../core/services/travel.service';

@Component({
  selector: 'app-home',
  imports: [Sidebar, CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})

export class Home {

  role: string = '';

  dashboard: any = {};

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private travelService: TravelService
  ) {}

  ngOnInit() {

    this.role = localStorage.getItem('role') || '';

    this.loadDashboard();

  }

  loadDashboard() {

    this.travelService
      .getDashboardStats()
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.dashboard = res;

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to load dashboard data.'
          );

        }

      });

  }

  logout() {

    localStorage.clear();

    this.toastr.info(
      'Logged out successfully.'
    );

    this.router.navigate(['/login']);

  }

}