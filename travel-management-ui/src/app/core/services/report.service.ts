import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})

export class ReportService {

  apiUrl = 'https://localhost:7123/api/Reports';

  constructor(
    private http: HttpClient
  ) { }

  getTravelCosts() {

    return this.http.get(
      `${this.apiUrl}/travel-costs`
    );

  }

  getExpenseSummary() {

    return this.http.get(
      `${this.apiUrl}/expense-summary`
    );

  }

  getEmployeeHistory(userId: number) {

    return this.http.get(
      `${this.apiUrl}/employee-history/${userId}`
    );

  }

}