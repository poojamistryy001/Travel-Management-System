import { Component } from '@angular/core';

import { CommonModule } from '@angular/common';

import { HttpClient } from '@angular/common/http';

import { Sidebar } from '../../../layout/sidebar/sidebar';
import { ToastrService } from 'ngx-toastr';
import { environment } from '../../../../environments/environment';

@Component({
  selector: 'app-audit-logs',

  standalone: true,

  imports: [
    CommonModule,
    Sidebar
  ],

  templateUrl: './audit-logs.html',

  styleUrl: './audit-logs.css'
})

export class AuditLogs {

  logs: any[] = [];

  apiUrl = `${environment.apiUrl}/Admin`;

  constructor(
    private http: HttpClient,
    private toastr: ToastrService
  ) { }

  ngOnInit() {

    this.loadLogs();

  }

  loadLogs() {

    this.http
      .get<any[]>(`${this.apiUrl}/audit-logs`)

      .subscribe({

        next: (res) => {

          console.log(res);

          this.logs = res;

        },

        error: (err) => {

          console.log(err);

          this.toastr.error('Failed to load audit logs.');

        }

      });

  }

}