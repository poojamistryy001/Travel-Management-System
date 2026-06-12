import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class ItineraryService {
  apiUrl = 'https://localhost:7123/api/Itinerary';

  constructor(private http: HttpClient) { }

  addItinerary(data: any) {
    return this.http.post(this.apiUrl, data);
  }

  getItineraries(travelRequestId: number) {
    return this.http.get(`${this.apiUrl}/${travelRequestId}`);
  }

  getItineraryByRequestId(requestId: number) {
    return this.http.get(`${this.apiUrl}/${requestId}`);
  }
}
