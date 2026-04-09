import { routes } from './../../app.routes';
import { Component, OnInit } from '@angular/core';
import {
  ActivatedRoute,
  NavigationEnd,
  Router,
  RouterModule,
  RouterOutlet,
} from '@angular/router';
import { ProfileService } from '../../services/profile/profile.service';
import { AccountComponent } from '../account/account.component';
import { SidebarComponent } from '../../components/sidebar/sidebar.component';
import { LoadingSpinnerComponent } from '../../components/loading-spinner/loading-spinner.component';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [
    RouterModule,
    RouterOutlet,
    AccountComponent,
    SidebarComponent,
    LoadingSpinnerComponent,
  ],
  providers: [ProfileService],
  templateUrl: './profile.component.html',
})
export class ProfileComponent implements OnInit {
  userInfo: any = {};
  showAccount: boolean = true;
  isLoading = true;
  address: string[] = [];
  constructor(public profileService: ProfileService, private router: Router) {}

  ngOnInit(): void {
    this.profileService.getProfile().subscribe({
      next: (data: any) => {
        if (data.image && !data.image.includes(
            'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png'
          )) {
          data.image = 'data:image/png;base64,' + data.image;
        }
        this.userInfo = data;
        this.address = this.userInfo.address;
        console.log(this.userInfo);
        this.isLoading = false;
      },
      error: (error) => {
        console.error(error);
      },
    });
    this.router.events.subscribe((val) => {
      if (val instanceof NavigationEnd) {
        if (val.url === '/profile') {
          this.showAccount = true;
        } else {
          this.showAccount = false;
        }
      }
    });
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
  isAddressEmpty(): boolean {
    return this.address.length === 0;
  }
}
