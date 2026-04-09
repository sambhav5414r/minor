import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { UserServiceService } from '../../services/user/user-service.service';
import { Router, RouterLink } from '@angular/router';
import Swal from 'sweetalert2';

const EMAIL_TYPOS: Record<string, string> = {
  'gamil.com': 'gmail.com', 'gmial.com': 'gmail.com', 'gmal.com': 'gmail.com',
  'gimail.com': 'gmail.com', 'goggle.com': 'google.com',
  'yaho.com': 'yahoo.com', 'yhaoo.com': 'yahoo.com', 'yahooo.com': 'yahoo.com',
  'outlok.com': 'outlook.com', 'outloo.com': 'outlook.com', 'hotmal.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com', 'icloud.com': 'icloud.com'
};

function emailValidator(control: AbstractControl): ValidationErrors | null {
  const email = (control.value || '').toLowerCase().trim();
  if (!email) {
    return { required: true };
  }
  const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailPattern.test(email)) {
    return { invalidEmail: true };
  }
  const [localPart, domain] = email.split('@');
  if (!domain || !domain.includes('.')) {
    return { invalidDomain: 'Invalid domain format' };
  }
  if (localPart.length > 64) {
    return { invalidEmail: 'Local part too long' };
  }
  if (email.length > 254) {
    return { invalidEmail: 'Email too long' };
  }
  const typoDomain = Object.keys(EMAIL_TYPOS).find(t => domain === t || domain.endsWith('.' + t));
  if (typoDomain) {
    return { typo: `Did you mean ${EMAIL_TYPOS[typoDomain]}?` };
  }
  const disposableDomains = ['tempmail.com', 'throwaway.com', '10minutemail.com', 'guerrillamail.com', 'mailinator.com'];
  if (disposableDomains.includes(domain)) {
    return { disposable: 'Please use a permanent email address' };
  }
  return null;
}

function phoneValidator(control: AbstractControl): ValidationErrors | null {
  const phone = control.value?.trim() || '';
  if (!phone) {
    return { required: true };
  }
  if (!/^\d+$/.test(phone)) {
    return { invalidPhone: 'Only numbers allowed' };
  }
  if (!/^\d{10}$/.test(phone)) {
    return { invalidPhone: 'Enter exactly 10 digits' };
  }
  return null;
}

function fullNameValidator(control: AbstractControl): ValidationErrors | null {
  const name = control.value?.trim() || '';
  if (!name) {
    return null;
  }
  if (/\d/.test(name)) {
    return { invalidName: 'Numbers not allowed in name' };
  }
  return null;
}

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './signup.component.html',
  styles: ``,
})
export class SignupComponent implements OnInit {
  signupForm: FormGroup;
  errorMessage = '';
  successMessage = '';
  isLoading: boolean = false;
  pageLoading: boolean = true;
  googleLoading: boolean = false;
  facebookLoading: boolean = false;
  showPassword: boolean = false;
  showConfirmPassword: boolean = false;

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
        text: 'Facebook signup will be available shortly!',
        confirmButtonColor: '#4c1d95',
      });
    }, 2000);
  }

  onGoogleClick(): void {
    this.googleLoading = true;
    setTimeout(() => {
      this.googleLoading = false;
      Swal.fire({
        icon: 'info',
        title: 'Coming Soon',
        text: 'Google signup will be available shortly!',
        confirmButtonColor: '#4c1d95',
      });
    }, 2000);
  }

  passwordMatchValidator(controlName: string, matchingControlName: string) {
    return (formGroup: FormGroup) => {
      const control = formGroup.get(controlName);
      const matchingControl = formGroup.get(matchingControlName);
      if (control && matchingControl && control.value !== matchingControl.value) {
        matchingControl.setErrors({ mismatch: true });
      } else {
        matchingControl?.setErrors(null);
      }
    };
  }

  constructor(
    private fb: FormBuilder,
    private userService: UserServiceService,
    private router: Router
  ) {
    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required, fullNameValidator]],
      email: ['', [Validators.required, emailValidator]],
      phone: ['', [Validators.required, phoneValidator]],
      username: ['', Validators.required],
      password: ['', [Validators.required, Validators.minLength(8)]],
      passwordConfirm: ['', Validators.required],
      terms: [false, Validators.requiredTrue]
    }, { validators: this.passwordMatchValidator('password', 'passwordConfirm') });
  }

  togglePasswordVisibility(): void {
    this.showPassword = !this.showPassword;
  }

  toggleConfirmPasswordVisibility(): void {
    this.showConfirmPassword = !this.showConfirmPassword;
  }

  onPaste(event: Event, field: string): void {
    event.preventDefault();
    Swal.fire({
      icon: 'warning',
      title: 'Paste Not Allowed',
      text: `Pasting is not allowed for ${field}`,
      confirmButtonColor: '#4c1d95',
    });
  }

  onFullNameInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[0-9]/g, '');
    this.signupForm.patchValue({ fullName: input.value });
  }

  onPhoneInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    input.value = input.value.replace(/[^0-9]/g, '');
    this.signupForm.patchValue({ phone: input.value });
  }

  get f() {
    return this.signupForm.controls;
  }

  onTermsChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.signupForm.patchValue({ terms: checked });
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.successMessage = '';
    
    if (this.signupForm.valid) {
      const formData = this.signupForm.value;
      this.isLoading = true;
      this.userService.signup(formData).subscribe({
        next: (response) => {
          this.isLoading = false;
          localStorage.setItem('userData', response.fullName);
          localStorage.setItem('userEmail', response.email);
          localStorage.setItem('userPhone', response.phone);
          localStorage.setItem('userUsername', response.username);
          localStorage.setItem('role', response.role);
          localStorage.setItem('token', response.token);
          this.successMessage = 'Account created successfully! Redirecting to login...';
          setTimeout(() => {
            this.router.navigate(['/login']);
          }, 1500);
        },
        error: (error) => {
          this.isLoading = false;
          this.errorMessage = error.error?.message || error.message || 'Signup failed. Please try again.';
        },
      });
    } else {
      this.errorMessage = 'Please fill all fields correctly.';
      this.signupForm.markAllAsTouched();
    }
  }
}
