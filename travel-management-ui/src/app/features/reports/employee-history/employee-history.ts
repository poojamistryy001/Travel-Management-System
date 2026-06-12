import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ToastrService } from 'ngx-toastr';
import { ReportService } from '../../../core/services/report.service';

@Component({
  selector: 'app-employee-history',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './employee-history.html',

  styleUrl: './employee-history.css'
})

export class EmployeeHistory {

  reports: any[] = [];

  constructor(
    private reportService: ReportService,
    private toastr: ToastrService
  ) {

    this.loadReports();

  }

  loadReports() {

    // get employee id from data 

   const userId = 1; // replace with actual method to get user id

    this.reportService
      .getEmployeeHistory(userId)

      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.reports = res;

        },

        error: (err) => {

          console.log(err);
          this.toastr.error('Error occurred while loading employee history'); 
        }

      });

  }

}