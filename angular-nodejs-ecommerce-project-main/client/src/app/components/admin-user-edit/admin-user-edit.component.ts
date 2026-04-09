import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProfileService } from '../../services/profile/profile.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-admin-user-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  providers: [ProfileService],
  templateUrl: './admin-user-edit.component.html',
})
export class AdminUserEditComponent implements OnInit {
  userForm: FormGroup;
  username: string = '';
  isLoading = true;
  userData: any = null;

  constructor(
    private profileService: ProfileService,
    private formBuilder: FormBuilder,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.userForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      phone: ['', Validators.required],
      country: ['', Validators.required],
      city: ['', Validators.required],
      zip: ['', Validators.required],
      street1: ['', Validators.required],
      street2: [''],
      state: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.route.queryParams.subscribe((params) => {
      this.username = params['username'];
      if (this.username) {
        this.loadUserData();
      }
    });
  }

  loadUserData() {
    this.profileService.getUserByUsername(this.username).subscribe({
      next: (data: any) => {
        this.userData = data.user || data.data || data;
        this.userForm.patchValue({
          fullName: this.userData.fullName,
          email: this.userData.email,
          username: this.userData.username,
          phone: this.userData.phone,
          country: this.userData.address?.[0]?.country || '',
          city: this.userData.address?.[0]?.city || '',
          zip: this.userData.address?.[0]?.zip || '',
          street1: this.userData.address?.[0]?.street1 || '',
          street2: this.userData.address?.[0]?.street2 || '',
          state: this.userData.address?.[0]?.state || '',
        });
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading user:', error);
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load user data',
          confirmButtonColor: '#4c1d95',
        });
        this.router.navigate(['/admin-dashboard/accounts-overview']);
      },
    });
  }

  onSubmit() {
    if (this.userForm.valid) {
      Swal.fire({
        title: 'Are you sure?',
        text: 'You want to save these changes!',
        icon: 'question',
        showCancelButton: true,
        confirmButtonText: 'Yes, save it!',
        cancelButtonText: 'Cancel',
        confirmButtonColor: '#4c1d95',
        cancelButtonColor: '#d33',
      }).then((result) => {
        if (result.isConfirmed) {
          const updatedUserData = {
            fullName: this.userForm.value.fullName,
            email: this.userForm.value.email,
            username: this.userForm.value.username,
            phone: this.userForm.value.phone,
            address: [
              {
                country: this.userForm.value.country,
                city: this.userForm.value.city,
                zip: this.userForm.value.zip,
                street1: this.userForm.value.street1,
                street2: this.userForm.value.street2,
                state: this.userForm.value.state,
              },
            ],
          };

          this.profileService.adminUpdateProfile(updatedUserData).subscribe({
            next: (response) => {
              Swal.fire({
                icon: 'success',
                title: 'Saved!',
                text: 'User profile has been updated.',
                confirmButtonColor: '#4c1d95',
              }).then(() => {
                this.router.navigate(['/admin-dashboard/accounts-overview']);
              });
            },
            error: (error) => {
              console.error('Error updating profile:', error);
              Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to update profile.',
                confirmButtonColor: '#4c1d95',
              });
            },
          });
        }
      });
    }
  }

  onCancel() {
    this.router.navigate(['/admin-dashboard/accounts-overview']);
  }
}