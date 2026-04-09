import { Component } from '@angular/core';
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

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [FormsModule, CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './forgot-password.component.html',
  providers: [UserServiceService],
  // styleUrls: ``,
})
export class ForgotPasswordComponent {
  forgetpasswordForm: FormGroup;
  showPopup: boolean = false;

  constructor(
    private formBuilder: FormBuilder,
    private userService: UserServiceService,
    private router: Router
  ) {
    this.forgetpasswordForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
    });
  }

  onSubmit(): void {
    if (this.forgetpasswordForm.valid) {
      // Show popup immediately for demo purposes
      this.showPopup = true;
      
      // Also call the API in background
      const email = this.forgetpasswordForm.value;
      this.userService.forgetPassword(email).subscribe({
        next: (response) => {
          localStorage.setItem('resetToken', response.resetToken);
        },
        error: (error) => {
          console.log('Password reset failed:', error);
        },
      });
    }
  }

  closePopup(): void {
    this.showPopup = false;
    this.router.navigate(['/reset-password']);
  }
}
