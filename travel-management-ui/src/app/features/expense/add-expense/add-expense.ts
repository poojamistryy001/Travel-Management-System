import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ExpenseService } from '../../../core/services/expense.service';

@Component({
  selector: 'app-add-expense',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Sidebar],
  templateUrl: './add-expense.html',
  styleUrl: './add-expense.css'
})
export class AddExpense {

  expenseForm: FormGroup;
  selectedFile: File | null = null;

  constructor(
    private fb: FormBuilder,
    private expenseService: ExpenseService,
    private toastr: ToastrService
  ) {

    this.expenseForm = this.fb.group({
      travelRequestId: ['', Validators.required],
      category: ['', Validators.required],
      amount: ['', Validators.required],
      description: ['']
    });

  }

  onFileSelected(event: any) {
    this.selectedFile = event.target.files[0];
  }

  submit() {

    if (this.expenseForm.invalid) {
      this.toastr.warning('Please fill all required fields');
      return;
    }

    const formData = new FormData();

    formData.append('travelRequestId', this.expenseForm.value.travelRequestId);
    formData.append('category', this.expenseForm.value.category);
    formData.append('amount', this.expenseForm.value.amount);
    formData.append('description', this.expenseForm.value.description || '');

    if (this.selectedFile) {
      formData.append('receipt', this.selectedFile);
    }

    this.expenseService.addExpense(formData)
      .subscribe({

        next: () => {
          this.toastr.success('Expense Added Successfully');
          this.expenseForm.reset();
          this.selectedFile = null;
        },

        error: (err) => {
          console.log(err);
          this.toastr.error('Failed to add expense');
        }

      });

  }
}