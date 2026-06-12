import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Sidebar } from '../../../layout/sidebar/sidebar';
import { TravelService } from '../../../core/services/travel.service';
import { RouterModule } from '@angular/router';
import { ItineraryService } from '../../../core/services/itinerary.service';

declare var bootstrap: any;

@Component({
  selector: 'app-my-requests',
  imports: [CommonModule, Sidebar, RouterModule],
  templateUrl: './my-requests.html',
  styleUrl: './my-requests.css'
})
export class MyRequests implements OnInit {

  selectedRequestId: number | null = null;
  selectedItinerary: any = null;
  selectedRequest: any = null;
  

  loadingItinerary = false;

  requests: any[] = [];

  constructor(
    private travelService: TravelService,
    private itineraryService: ItineraryService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.loadRequests();

  }

  loadRequests() {

    this.travelService.getMyRequests()
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.requests = res;

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Error occurred while loading requests');

        }

      });

  }

  submit(id: number) {

    this.travelService.submitRequest(id)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          this.toastr.success(
            'Request Submitted Successfully'
          );

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            err?.error || 'Error occurred while submitting request'
          );

        }

      });

  }

  getStepClass(status: string, step: string): boolean {

    const steps = [

      'Draft',

      'Pending Manager Approval',

      'Pending Finance Approval',

      'Finance Approved',

      'Itinerary Created',

      'Travel In Progress',

      'Travel Completed',

      'Expense Submitted',

      'Reimbursement Processing',

      'Reimbursement Completed'

    ];

    return steps.indexOf(status) >= steps.indexOf(step);
  }

  toggleTimeline(id: number) {

    if (this.selectedRequestId === id) {

      this.selectedRequestId = null;

      this.selectedItinerary = null;

      return;
    }

    this.selectedRequestId = id;

    this.loadItinerary(id);
  }

  loadItinerary(requestId: number) {

    this.loadingItinerary = true;

    this.itineraryService
      .getItineraryByRequestId(requestId)

      .subscribe({

        next: (res: any) => {

          if (res.length > 0) {

            this.selectedItinerary = res[0];

          }
          else {

            this.selectedItinerary = null;

          }

          this.loadingItinerary = false;
        },

        error: () => {

          this.loadingItinerary = false;

        }

      });

  }
  completeTravel(id: number) {

    this.travelService
      .completeTravel(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Travel completed successfully'
          );

          this.loadRequests();
        },

        error: () => {

          this.toastr.error(
            'Failed to update status'
          );
        }
      });
  }


  openDetails(item: any) {

  this.selectedRequest = item;

  const modal = new bootstrap.Modal(
    document.getElementById('detailsModal')
  );

  modal.show();

}


}