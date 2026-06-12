import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { ItineraryService } from '../../../core/services/itinerary.service';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-itinerary-list',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],

  templateUrl: './itinerary-list.html',

  styleUrl: './itinerary-list.css'
})

export class ItineraryList {

  travelRequestId = 0;

  itineraries: any[] = [];

  constructor(
    private itineraryService: ItineraryService,
    private toastr: ToastrService
  ) { }

  loadData() {

    this.itineraryService
      .getItineraries(this.travelRequestId)

      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.itineraries = res;

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Error occurred while loading itineraries');

        }

      });

  }
  getTotal(item: any) {
    return (
      (item.travelCost || 0)
      +
      (item.hotelCost || 0)
    );
  }

}