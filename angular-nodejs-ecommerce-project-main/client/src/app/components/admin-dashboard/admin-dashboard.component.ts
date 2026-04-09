import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-dashboard',
  imports: [CommonModule, RouterModule],
  standalone: true,
  templateUrl: './admin-dashboard.component.html',
})
export class AdminDashboardComponent {
  isSidebarOpen = false;

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    Swal.fire({
      title: 'Logout',
      text: 'Are you sure you want to logout?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4c1d95',
      cancelButtonColor: '#f59e0b',
      confirmButtonText: 'Logout',
      cancelButtonText: 'Cancel',
      background: '#fff',
      color: '#1f2937',
    }).then((result) => {
      if (result.isConfirmed) {
        localStorage.removeItem('token');
        localStorage.removeItem('role');
        window.location.href = '/home';
      }
    });
  }
}
