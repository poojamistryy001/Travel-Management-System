import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from '../../../environments/environment';

@Injectable({
    providedIn: 'root'
})
export class AdminService {

    private apiUrl = `${environment.apiUrl}/Admin`;

    constructor(private http: HttpClient) { }

    getDashboardStats() {
        return this.http.get(`${this.apiUrl}/dashboard-stats`);
    }

    getUsers() {
        return this.http.get(`${this.apiUrl}/users`);
    }

    addUser(data: any) {
        return this.http.post(`${this.apiUrl}/users`, data);
    }

    getUserById(id: number) {
        return this.http.get(`${this.apiUrl}/users/${id}`);
    }

    updateUser(id: number, data: any) {
        return this.http.put(`${this.apiUrl}/users/${id}`, data);
    }

    deleteUser(id: number) {
        return this.http.delete(`${this.apiUrl}/users/${id}`);
    }

    getAuditLogs() {
        return this.http.get(`${this.apiUrl}/audit-logs`);
    }

}