import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

import { PolicyService } from '../../../core/services/policy.service';
import { Sidebar } from '../../../layout/sidebar/sidebar';

@Component({
  selector: 'app-policy-management',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    Sidebar
  ],

  templateUrl: './policy-management.html',
  styleUrl: './policy-management.css'
})
export class PolicyManagement implements OnInit {

  policy: any = {};

  constructor(
    private policyService: PolicyService,
    private toastr: ToastrService
  ) { }

  ngOnInit(): void {

    this.loadPolicy();

  }

  loadPolicy() {

    this.policyService.getPolicy()
      .subscribe({

        next: (res: any) => {

          this.policy = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

  updatePolicy() {

    this.policyService
      .updatePolicy(
        this.policy.id,
        this.policy
      )
      .subscribe({

        next: () => {

          this.toastr.success(
            'Policy Updated Successfully'
          );

        },

        error: (err) => {

          console.log(err);

          this.toastr.error(
            'Failed to update policy'
          );

        }

      });

  }

}