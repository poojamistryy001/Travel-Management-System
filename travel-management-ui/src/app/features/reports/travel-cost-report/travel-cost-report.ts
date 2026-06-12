import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { ReportService } from '../../../core/services/report.service';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-travel-cost-report',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './travel-cost-report.html',

  styleUrl: './travel-cost-report.css'
})

export class TravelCostReport {

  reports: any[] = [];

  constructor(
    private reportService: ReportService,
    private toastr: ToastrService
  ) {

    this.loadReports();

  }

  loadReports() {

    this.reportService
      .getTravelCosts()

      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.reports = res;

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Error occurred while loading travel costs');

        }

      });

  }

}