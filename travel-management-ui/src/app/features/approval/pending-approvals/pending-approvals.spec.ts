import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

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
    private travelService: TravelService
  ) { }

  ngOnInit(): void {

    this.loadRequests();

  }

  loadRequests() {

    this.travelService.getPendingApprovals()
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

    this.travelService.approveRequest(id)
      .subscribe({

        next: () => {

          alert('Request Approved');

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  reject(id: number) {

    this.travelService.rejectRequest(id)
      .subscribe({

        next: () => {

          alert('Request Rejected');

          this.loadRequests();

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}