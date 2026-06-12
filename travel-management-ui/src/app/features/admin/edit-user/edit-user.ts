import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

import {
  ActivatedRoute,
  Router
} from '@angular/router';

import { HttpClient } from '@angular/common/http';

import { Sidebar } from '../../../layout/sidebar/sidebar';

import { environment } from '../../../../environments/environment';

import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-edit-user',

  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule,
    Sidebar
  ],

  templateUrl: './edit-user.html',

  styleUrl: './edit-user.css'
})

export class EditUser {

  userForm!: FormGroup;

  userId!: number;

  apiUrl = `${environment.apiUrl}/Admin`;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private route: ActivatedRoute,
    private router: Router,
    private toastr: ToastrService
  ) { }

  ngOnInit() {

    this.userId = Number(
      this.route.snapshot.paramMap.get('id')
    );

    this.userForm = this.fb.group({

      name: ['', Validators.required],

      email: ['', Validators.required],

      role: ['', Validators.required],

      managerId: ['']

    });

    this.loadUser();

  }

  loadUser() {

    this.http
      .get<any>(`${this.apiUrl}/user/${this.userId}`)

      .subscribe({

        next: (res) => {

          console.log(res);

          this.userForm.patchValue({

            name: res.name,

            email: res.email,

            role: res.role,

            managerId: res.managerId

          });

        },

        error: (err) => {

          console.log(err);
          this.toastr.error('Failed to load user');

        }

      });

  }

  updateUser() {

    this.http.put(

      `${this.apiUrl}/update-user/${this.userId}`,

      this.userForm.value

    ).subscribe({

      next: () => {

        this.toastr.success('User updated successfully');

        this.router.navigate(['/users-list']);

      },

      error: (err) => {

        console.log(err);

        this.toastr.error('Failed to update user');

      }

    });

  }

  

}