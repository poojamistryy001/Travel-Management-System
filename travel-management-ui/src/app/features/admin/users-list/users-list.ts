import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Sidebar } from '../../../layout/sidebar/sidebar';
import { environment } from '../../../../environments/environment';
import { RouterModule } from '@angular/router';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, Sidebar, RouterModule],
  templateUrl: './users-list.html',
  styleUrl: './users-list.css'
})
export class UsersList {

  users: any[] = [];

  apiUrl = `${environment.apiUrl}/Admin`;

  constructor(private http: HttpClient, private toastr: ToastrService) { }

  ngOnInit() {
    this.loadUsers();
  }

  loadUsers() {

    this.http.get<any[]>(`${this.apiUrl}/users`)
      .subscribe({
        next: (res) => {
          console.log(res);
          this.users = res;
        },
        error: (err) => {
          console.log(err);
          this.toastr.error('Failed to load users');
        }
      });

  }

  deleteUser(id: number) {

    if (confirm('Delete this user?')) {

      this.http.delete(
        `${this.apiUrl}/users/${id}`,
        {
          responseType: 'text' as 'json'
        }
      )

        .subscribe({

          next: () => {

            this.loadUsers();

            this.toastr.success('User deleted successfully');

          },

          error: (err) => {

            console.log(err);

            this.toastr.error('Failed to delete user');

          }

        });

    }

  }

}