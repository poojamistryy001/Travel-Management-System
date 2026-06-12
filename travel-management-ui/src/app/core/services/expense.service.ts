import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ExpenseService {
  apiUrl = 'https://localhost:7123/api/Expense';

  constructor(private http: HttpClient) {}

  addExpense(data: FormData) {
    return this.http.post(`${this.apiUrl}`, data);
  }

  getExpenses(travelRequestId: number) {
    return this.http.get(`${this.apiUrl}/${travelRequestId}`);
  }

  getAllExpenses(){
    return this.http.get(`${this.apiUrl}`);
  }
}
