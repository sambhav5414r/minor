import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { UserServiceService } from '../../services/user/user-service.service';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.component.html',
})
export class LoginComponent implements OnInit {
  loginForm: FormGroup;
  errorMessage: string = '';
  isLoading: boolean = false;
  pageLoading: boolean = true;
  facebookLoading: boolean = false;
  googleLoading: boolean = false;
  showPassword: boolean = false;

  constructor(
    private fb: FormBuilder,
    private userService: UserServiceService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    setTimeout(() => {
      this.pageLoading = false;
    }, 500);
  }
  
  onFacebookClick(): void {
    this.facebookLoading = true;
    setTimeout(() => {
      this.facebookLoading = false;
      Swal.fire({
        icon: 'info',
        title: 'Coming Soon',
        text: 'Facebook login will be available shortly!',
        confirmButtonColor: '#4c1d95',
      });
    }, 1500);
  }
  
  onGoogleClick(): void {
    this.googleLoading = true;
    setTimeout(() => {
      this.googleLoading = false;
      Swal.fire({
        icon: 'info',
        title: 'Coming Soon',
        text: 'Google login will be available shortly!',
        confirmButtonColor: '#4c1d95',
      });
    }, 1500);
  }
  
  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.errorMessage = '';
    if (this.loginForm.valid) {
      this.isLoading = true;
      const formData = this.loginForm.value;
      this.userService.login(formData).subscribe({
        next: (response) => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('role', response.role);
          this.isLoading = false;
          if (localStorage.getItem('role') == 'admin') {
            this.router.navigate(['/admin-dashboard/overview']);
          } else {
            this.router.navigate(['/home']);
          }
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || 'Invalid username or password';
        },
      });
    }
  }
}
