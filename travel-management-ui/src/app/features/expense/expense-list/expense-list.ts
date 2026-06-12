import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ToastrService } from 'ngx-toastr';
import { ExpenseService } from '../../../core/services/expense.service';

@Component({
  selector: 'app-expense-list',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './expense-list.html',

  styleUrl: './expense-list.css'
})

export class ExpenseList {

  expenses: any[] = [];

  constructor(
    private expenseService: ExpenseService,
    private toastr: ToastrService
  ) {

    this.loadExpenses();

  }

  loadExpenses() {

  this.expenseService
    .getAllExpenses()

    .subscribe({

      next: (res: any) => {

        console.log(res);

        this.expenses = res;

      },

      error: (err) => {

        console.log(err);

        this.toastr.error(
          'Error occurred while loading expenses'
        );

      }

    });

}

}