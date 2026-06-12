import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ReportService } from '../../../core/services/report.service';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-expense-summary',
  standalone: true,
  imports: [
    CommonModule,
    Sidebar
  ],
  templateUrl: './expense-summary.html',
  styleUrl: './expense-summary.css'
})
export class ExpenseSummary implements OnInit {

  report: any = {
    totalExpense: 0,
    totalApproved: 0,
    totalPending: 0
  };

  summaryRows = [
    { id: 1, type: 'Total Expense', valueKey: 'totalExpense' },
    { id: 2, type: 'Total Approved', valueKey: 'totalApproved' },
    { id: 3, type: 'Total Pending', valueKey: 'totalPending' }
  ];

  constructor(
    private reportService: ReportService,
    private toastr: ToastrService
  ) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports() {
    this.reportService.getExpenseSummary().subscribe({
      next: (res: any) => {

        console.log('API Response:', res);

        this.report = {
          totalExpense: res?.totalExpense ?? 0,
          totalApproved: res?.totalApproved ?? 0,
          totalPending: res?.totalPending ?? 0
        };

      },

      error: (err) => {
        console.error('API Error:', err);

        this.report = {
          totalExpense: 0,
          totalApproved: 0,
          totalPending: 0
        };
        this.toastr.error('Error occurred while loading expense summary');
      }
    });
  }
}