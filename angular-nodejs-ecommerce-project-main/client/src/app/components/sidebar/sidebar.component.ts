import { AfterContentInit, Component, Input, OnInit } from '@angular/core';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule, CommonModule],
  templateUrl: './sidebar.component.html',
  styles: ``,
})
export class SidebarComponent {
  @Input() userInfo: any;

  constructor(private router: Router) {}

  getImageUrl(): string {
    if (!this.userInfo?.image) {
      return 'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png';
    }
    if (this.userInfo.image.includes('uxwing')) {
      return this.userInfo.image;
    }
    if (this.userInfo.image.startsWith('data:image')) {
      return this.userInfo.image;
    }
    return 'data:image/png;base64,' + this.userInfo.image;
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
        this.router.navigate(['/home']);
      }
    });
  }
}
