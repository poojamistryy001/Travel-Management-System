import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { HttpClient } from '@angular/common/http';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { environment } from '../../../../environments/environment';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-policy-violations',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './policy-violations.html',

  styleUrl: './policy-violations.css'
})

export class PolicyViolations {

  requests: any[] = [];

  apiUrl = `${environment.apiUrl}/Admin`;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) {

    this.loadRequests();

  }

  loadRequests() {

    this.http.get<any[]>(
      `${this.apiUrl}/policy-violations`
    )

      .subscribe({

        next: (res) => {

          this.requests = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  override(id: number) {

    this.http.put(
      `${this.apiUrl}/override-policy/${id}`,
      {}
    )

      .subscribe({

        next: () => {

          this.toastr.success('Policy overridden');

          this.loadRequests();

        }

      });

  }

  reject(id: number) {

    this.http.put(
      `${this.apiUrl}/reject-policy/${id}`,
      {}
    )

      .subscribe({

        next: () => {

          this.toastr.success('Request rejected');

          this.loadRequests();

        }

      });

  }

}