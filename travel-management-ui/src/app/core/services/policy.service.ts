import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class PolicyService {

  apiUrl = 'https://localhost:7123/api/Policy';

  constructor(private http: HttpClient) { }

  getPolicy() {
    return this.http.get(this.apiUrl);
  }

  updatePolicy(id: number, data: any) {
    return this.http.put(
      `${this.apiUrl}/${id}`,
      data
    );
  }
}