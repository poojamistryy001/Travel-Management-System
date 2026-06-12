import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { ActivatedRoute, Router } from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { ToastrService } from 'ngx-toastr';

import { environment } from '../../../../environments/environment';

import { Sidebar } from '../../../layout/sidebar/sidebar';

@Component({
  selector: 'app-edit-request',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    Sidebar
  ],

  templateUrl: './edit-request.html',

  styleUrl: './edit-request.css'
})

export class EditRequest {

  requestForm!: FormGroup;

  requestId!: number;

  apiUrl = `${environment.apiUrl}/TravelRequest`;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private http: HttpClient,
    private toastr: ToastrService,
    private router: Router
  ) { }

  ngOnInit() {

    this.requestId =
      Number(this.route.snapshot.paramMap.get('id'));

    this.requestForm = this.fb.group({

      destination: ['', Validators.required],

      startDate: ['', Validators.required],

      endDate: ['', Validators.required],

      purpose: ['', Validators.required],

      estimatedBudget: ['', Validators.required]

    });

    this.loadRequest();

  }

  // =========================================
  // LOAD REQUEST
  // =========================================

  loadRequest() {

    this.http
      .get(`${this.apiUrl}/request/${this.requestId}`)
      .subscribe({

        next: (res: any) => {

          this.requestForm.patchValue({

            destination: res.destination,

            startDate: res.startDate?.split('T')[0],

            endDate: res.endDate?.split('T')[0],

            purpose: res.purpose,

            estimatedBudget: res.estimatedBudget

          });

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to load request'
          );

        }

      });

  }

  // =========================================
  // UPDATE REQUEST
  // =========================================

  updateRequest() {

    if (this.requestForm.invalid) {

      return;

    }

    this.http
      .put(
        `${this.apiUrl}/update-request/${this.requestId}`,
        this.requestForm.value
      )

      .subscribe({

        next: () => {

          this.toastr.success(
            'Request updated successfully'
          );

          this.router.navigate(['/my-requests']);

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to update request'
          );

        }

      });

  }

}