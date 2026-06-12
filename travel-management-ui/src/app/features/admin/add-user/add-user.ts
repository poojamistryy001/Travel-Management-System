import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import { HttpClient } from '@angular/common/http';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../environments/environment';
import { OnInit } from '@angular/core'

@Component({
  selector: 'app-add-user',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    Sidebar
  ],
  templateUrl: './add-user.html',
  styleUrl: './add-user.css'
})
export class AddUser implements OnInit{

  userForm: FormGroup;
  managers: any[] = [];

  apiUrl = `${environment.apiUrl}/Auth`;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private toastr: ToastrService
  ) {

    this.userForm = this.fb.group({

      name: ['', Validators.required],

      email: ['', Validators.required],

      password: ['', Validators.required],

      role: ['', Validators.required],

      managerId: ['']

    });

  }

  ngOnInit(): void {

    this.loadManagers();

  }


  submit() {

    if (this.userForm.invalid) return;

    const payload = {

      ...this.userForm.value,

      managerId:
        this.userForm.value.managerId === '' ||
          this.userForm.value.managerId === null
          ? null
          : Number(this.userForm.value.managerId)

    };

    this.http.post(`${this.apiUrl}/register`, payload)
      .subscribe({

        next: (res) => {

          console.log(res);

          this.toastr.success('User Added Successfully');

          this.userForm.reset();

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Failed to add user');

        }

      });

  }

  loadManagers() {

    this.http.get<any[]>(
      `${this.apiUrl}/managers`
    )
      .subscribe({

        next: (res) => {

          this.managers = res;

        },

        error: (err) => {

          console.log(err);

        }

      });

  }

}