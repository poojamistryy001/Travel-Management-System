import { Component } from '@angular/core';

import { RouterModule, Router } from '@angular/router';

import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sidebar',

  imports: [
    RouterModule,
    CommonModule
  ],

  templateUrl: './sidebar.html',

  styleUrl: './sidebar.css'
})

export class Sidebar {

  role: string = '';

  isSidebarOpen = true;

  constructor(
    private router: Router
  ) {}

  ngOnInit() {

    this.role = localStorage.getItem('role') || '';

  }

  toggleSidebar() {

    this.isSidebarOpen = !this.isSidebarOpen;

  }

  logout() {

    localStorage.clear();

    this.router.navigate(['/login']);

  }

}