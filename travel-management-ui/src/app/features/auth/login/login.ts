import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ToastrService } from 'ngx-toastr';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {

  loginData = {
    email: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router,
    private toastr: ToastrService
  ) { }

  login() {

    this.authService.login(this.loginData)
      .subscribe({

        next: (res: any) => {

          console.log(res);

          // ✅ Save token
          localStorage.setItem('token', res.token);

          // ✅ Save role
          localStorage.setItem('role', res.role);

          // ✅ Redirect dashboard
          this.router.navigate(['/dashboard']);

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Invalid email or password');

        }

      });

  }

}