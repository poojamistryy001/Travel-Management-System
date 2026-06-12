import { Component } from '@angular/core';
import { ToastrService } from 'ngx-toastr';
import { CommonModule } from '@angular/common';

import { Sidebar } from '../../layout/sidebar/sidebar';

import { TravelService } from '../../core/services/travel.service';

@Component({
  selector: 'app-finance',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './finance.html',

  styleUrl: './finance.css'
})

export class Finance {

  requests: any[] = [];

  constructor(
    private travelService: TravelService,
    private toastr: ToastrService
  ) {

    this.loadRequests();

  }

  loadRequests() {

    this.travelService
      .getFinancePending()

      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.requests = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  approve(id: number) {

    this.travelService
      .financeApprove(id)

      .subscribe({

        next: () => {

          this.toastr.success('Finance Approved');

          this.loadRequests();

        },

        error: (err) => {

          this.toastr.error('Error occurred while approving finance');

          console.log(err);

        }

      });

  }

  reject(id: number) {

    this.travelService
      .financeReject(id)

      .subscribe({

        next: () => {

          this.toastr.success('Finance Rejected');

          this.loadRequests();

        },

        error: (err) => {

          this.toastr.error('Error occurred while rejecting finance');

          console.log(err);

        }

      });

  }

  markReimbursed(id: number) {

    this.travelService
      .reimbursementComplete(id)

      .subscribe({

        next: () => {

          this.toastr.success(
            'Reimbursement completed successfully'
          );

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to complete reimbursement'
          );

        }

      });

  }

  startProcessing(id: number) {

    this.travelService.startProcessing(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Reimbursement Processing Started'
          );

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to start processing'
          );

        }

      });

  }

  complete(id: number) {

    this.travelService.completeReimbursement(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Reimbursement Completed'
          );

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to complete reimbursement'
          );

        }

      });

  }

}