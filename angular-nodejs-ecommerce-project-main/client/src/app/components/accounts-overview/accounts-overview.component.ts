import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { UserServiceService } from '../../services/user/user-service.service';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmationDialogComponent } from '../user-deletion-confirmation/user-deletion-confirmation.component';
import { ProfileService } from '../../services/profile/profile.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-accounts-overview',
  standalone: true,
  imports: [CommonModule],
  providers: [UserServiceService, ProfileService],
  templateUrl: './accounts-overview.component.html',
})
export class AccountsOverviewComponent implements OnInit {
  allUsers: any[] = [];
  displayedUsers: any[] = [];
  currentPage = 0;
  pageSize = 5;
  selectedUser: any = null;
  constructor(
    private accountService: UserServiceService,
    private profileService: ProfileService,
    public dialog: MatDialog,
    private router: Router
  ) {}
  ngOnInit(): void {
    this.loadUsers();
  }
  openDialog(user: any) {
    this.router.navigate(['/admin-dashboard/accounts-overview/edit'], {
      queryParams: { username: user.username },
    });
  }

  deleteUser(user: any) {
    Swal.fire({
      title: 'Are you sure?',
      text: `You want to delete user "${user.username}"!`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, delete it!',
      cancelButtonText: 'Cancel',
      confirmButtonColor: '#d33',
      cancelButtonColor: '#4c1d95',
    }).then((result) => {
      if (result.isConfirmed) {
        this.profileService.adminDeleteUser(user.username).subscribe({
          next: (response) => {
            this.loadUsers();
            Swal.fire({
              icon: 'success',
              title: 'Deleted!',
              text: 'User Profile Deleted Successfully',
              confirmButtonColor: '#4c1d95',
            });
          },
          error: (error) => {
            console.error('Error deleting user:', error);
          },
        });
      }
    });
  }

  loadUsers(): void {
    this.accountService.getAllUsers().subscribe({
      next: (response: any) => {
        this.allUsers = response.data;
        // console.log('Total Users:', this.allUsers.length); // Check total users
        this.updateDisplayedProducts();
      },
      error: (error) => {
        console.log('Error:', error);
      },
    });
  }

  updateDisplayedProducts(): void {
    const startIndex = this.currentPage * this.pageSize;
    const endIndex = startIndex + this.pageSize;
    // console.log('Start Index:', startIndex);
    // console.log('End Index:', endIndex);
    this.displayedUsers = this.allUsers.slice(startIndex, endIndex);
    // console.log('Displayed Users:', this.displayedUsers.length); // Check displayed users
  }

  nextPage(): void {
    if ((this.currentPage + 1) * this.pageSize < this.allUsers.length) {
      this.currentPage++;
      console.log('Next Page:', this.currentPage);
      this.updateDisplayedProducts();
    }
  }

  prevPage(): void {
    if (this.currentPage > 0) {
      this.currentPage--;
      console.log('Previous Page:', this.currentPage);
      this.updateDisplayedProducts();
    }
  }

  // totalPages(): number {
  //   return Math.ceil(this.allUsers.length / this.pageSize);
  // }
}
