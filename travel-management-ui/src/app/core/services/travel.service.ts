import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})

export class TravelService {

  private apiUrl = `${environment.apiUrl}/TravelRequest`;
  private approvalUrl = `${environment.apiUrl}/Approval`;

  constructor(private http: HttpClient) { }

  getDashboardStats() {
    return this.http.get(`${this.apiUrl}/dashboard-stats`);
  }

  createRequest(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  getMyRequests() {
    return this.http.get(`${this.apiUrl}/my-requests`);
  }

  getPendingApprovals() {
    return this.http.get(`${this.apiUrl}/pending`);
  }

  approveRequest(id: number) {
    return this.http.put(`${this.approvalUrl}/approve/${id}`, {});
  }

  rejectRequest(id: number) {
    return this.http.put(`${this.apiUrl}/reject/${id}`, {});
  }

  submitRequest(id: number) {
    return this.http.post(`${this.apiUrl}/submit/${id}`, {}, { responseType: 'text' });
  }

  getFinancePending() {
    return this.http.get(`${this.apiUrl}/finance-pending`);
  }

  financeApprove(id: number) {
    return this.http.put(`${this.approvalUrl}/approve/${id}`, {});
  }

  financeReject(id: number) {
    return this.http.put(`${this.approvalUrl}/finance-reject/${id}`, {});
  }

  completeTravel(id: number) {
    return this.http.put(`${this.apiUrl}/travel-completed/${id}`,{});
  }

  reimbursementComplete(id: number) {
    return this.http.put(`${this.apiUrl}/reimbursement-complete/${id}`, {});
  }

  startProcessing(id: number) {
    return this.http.put(`${this.apiUrl}/start-processing/${id}`, {});
  }

  completeReimbursement(id: number) {
    return this.http.put(`${this.apiUrl}/reimbursement-complete/${id}`, {});
  }

}