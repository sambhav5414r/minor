import { Component, OnInit, OnDestroy } from '@angular/core';
import { ProfileService } from '../../services/profile/profile.service';
import { ActivatedRoute, Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    CommonModule,
    SidebarComponent,
    LoadingSpinnerComponent,
  ],
  providers: [ProfileService],
  templateUrl: './edit-profile.component.html',
})
export class EditProfileComponent implements OnInit, OnDestroy {
  userForm: FormGroup;
  fileToUpload: File | null = null;
  userInfo: any = {};
  isLoading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private profileService: ProfileService,
    private formBuilder: FormBuilder,
    private router: Router
  ) {
    this.userForm = this.formBuilder.group({});
  }

  ngOnInit() {
    this.userForm = this.formBuilder.group({
      fullName: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      username: ['', Validators.required],
      phone: ['', Validators.required],
      image: [''],
    });

    this.profileService.getProfile()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          if (data.image && data.image.includes(
              'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png'
            )) {
            data.image =
              'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png';
          } else if (data.image) {
            data.image = 'data:image/png;base64,' + data.image;
          } else {
            data.image = 'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png';
          }

          console.log(data);
          this.userInfo = data;
          this.userForm.patchValue(data);
          this.isLoading = false;
        },
        error: (error) => {
          console.error(error);
          this.isLoading = false;
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onSubmit() {
    if (this.userForm.valid) {
      const updatedUserData = this.userForm.value;
      console.log('Updated user data:', updatedUserData);
      const formData = new FormData();

      // Append the updated user data to the form data
      for (const key in updatedUserData) {
        formData.append(key, updatedUserData[key]);
      }

      // Append the file to the form data if a file was selected
      if (this.fileToUpload) {
        formData.append('image', this.fileToUpload);
      }
      console.log(formData);
      this.profileService.updateProfile(updatedUserData).subscribe({
        next: (response) => {
          console.log('Profile updated successfully:', response);
          this.router.navigate(['/profile']);
        },
        error: (error) => {
          console.error('Error updating profile:', error);
        },
      });
    }
  }

  onFileChange(event: any) {
    if (event.target.files && event.target.files.length) {
      this.fileToUpload = event.target.files[0];
      this.profileService.updateImage(this.fileToUpload).subscribe({
        next: (response) => {
          window.location.reload();
        },
        error: (error) => {
          console.error('Error updating image:', error);
        },
      });
    } else {
      this.fileToUpload = null;
    }
  }

  removePhoto() {
    Swal.fire({
      title: 'Remove Photo',
      text: 'Are you sure you want to remove your profile photo?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4c1d95',
      cancelButtonColor: '#f59e0b',
      confirmButtonText: 'Yes, remove it!',
      cancelButtonText: 'Cancel',
      background: '#fff',
      color: '#1f2937',
    }).then((result) => {
      if (result.isConfirmed) {
        this.profileService.removeImage().subscribe({
          next: (response) => {
            Swal.fire({
              icon: 'success',
              title: 'Removed!',
              text: 'Your profile photo has been removed.',
              confirmButtonColor: '#4c1d95',
            });
            window.location.reload();
          },
          error: (error) => {
            console.error('Error removing image:', error);
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to remove photo. Please try again.',
              confirmButtonColor: '#4c1d95',
            });
          },
        });
      }
    });
  }
}
