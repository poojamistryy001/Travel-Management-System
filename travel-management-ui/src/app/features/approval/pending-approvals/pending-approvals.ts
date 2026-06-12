import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Sidebar } from '../../../layout/sidebar/sidebar';

import { TravelService } from '../../../core/services/travel.service';

@Component({
  selector: 'app-pending-approvals',
  imports: [CommonModule, Sidebar],
  templateUrl: './pending-approvals.html',
  styleUrl: './pending-approvals.css'
})
export class PendingApprovals implements OnInit {

  requests: any[] = [];

  constructor(
    private travelService: TravelService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.loadRequests();

  }

  // =========================================
  // LOAD REQUESTS
  // =========================================

  loadRequests() {

    this.travelService.getPendingApprovals()
      .subscribe({

        next: (res: any) => {

          console.log(res);

          // ONLY PENDING REQUESTS

          this.requests = res.filter((x: any) =>
            x.status === 'Pending Manager Approval'
          );

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to load requests'
          );

        }

      });

  }

  // =========================================
  // APPROVE
  // =========================================

  approve(id: number) {

    this.travelService.approveRequest(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Request Approved'
          );

          // REMOVE FROM TABLE

          this.requests = this.requests.filter(
            x => x.id !== id
          );

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Approval failed'
          );

        }

      });

  }

  // =========================================
  // REJECT
  // =========================================

  reject(id: number) {

    this.travelService.rejectRequest(id)
      .subscribe({

        next: () => {

          this.toastr.success(
            'Request Rejected'
          );

          // REMOVE FROM TABLE

          this.requests = this.requests.filter(
            x => x.id !== id
          );

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Reject failed'
          );

        }

      });

  }

}