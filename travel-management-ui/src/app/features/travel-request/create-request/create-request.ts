import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ToastrService } from 'ngx-toastr';
import { TravelService } from '../../../core/services/travel.service';

@Component({
  selector: 'app-create-request',
  imports: [FormsModule, CommonModule, Sidebar],
  templateUrl: './create-request.html',
  styleUrl: './create-request.css'
})
export class CreateRequest {

  requestData = {

    userId: 1,

    destination: '',

    startDate: '',

    endDate: '',

    purpose: '',

    estimatedBudget: 0

  };

  constructor(
    private travelService: TravelService,
    private toastr: ToastrService
  ) { }

  submitRequest() {

    this.travelService.createRequest(this.requestData)
      .subscribe({

        next: (res) => {

          console.log(res);
          this.toastr.success('Travel request created successfully');
        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Something went wrong');

        }

      });

  }

}