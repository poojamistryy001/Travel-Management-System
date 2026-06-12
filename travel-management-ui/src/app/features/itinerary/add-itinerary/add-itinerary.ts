import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { ItineraryService } from '../../../core/services/itinerary.service';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-add-itinerary',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],

  templateUrl: './add-itinerary.html',

  styleUrl: './add-itinerary.css'
})

export class AddItinerary {

  itinerary = {
    travelRequestId: 0,

    fromLocation: '',
    toLocation: '',

    travelMode: '',

    carrierName: '',
    referenceNumber: '',

    departureDateTime: '',
    arrivalDateTime: '',

    hotelName: '',

    stayFrom: '',
    stayTo: '',

    emergencyContact: '',
    notes: '',

    travelCost: 0,
    hotelCost: 0
  };

  constructor(
    private itineraryService: ItineraryService,
    private toastr: ToastrService
  ) { }

  submit() {

    this.itineraryService
      .addItinerary(this.itinerary)

      .subscribe({

        next: (res) => {

          console.log(res);

          this.toastr.success('Itinerary Added');

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Error occurred while adding itinerary');

        }

      });

  }

}