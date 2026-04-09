import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { ContactService } from '../../services/contact/contact.service';

@Component({
  selector: 'app-contact-us',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './contact-us.component.html',
  styles: ``
})
export class ContactUsComponent {
  sendingMessage = false;
  showSuccessModal = false;
  contactForm: FormGroup;

  constructor(private fb: FormBuilder, private contactService: ContactService) {
    this.contactForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      fullName: ['', [Validators.required, Validators.minLength(3)]],
      category: ['', Validators.required],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  onSubmit(event: Event) {
    event.preventDefault();
    
    if (this.contactForm.invalid) {
      Swal.fire({
        icon: 'error',
        title: 'Missing Information',
        text: 'Please fill in all required fields correctly.',
        confirmButtonColor: '#4c1d95',
      });
      this.contactForm.markAllAsTouched();
      return;
    }
    
    this.sendingMessage = true;
    
    this.contactService.submitContact(this.contactForm.value).subscribe({
      next: () => {
        setTimeout(() => {
          this.sendingMessage = false;
          this.showSuccessModal = true;
          this.contactForm.reset();
        }, 1900);
      },
      error: (err) => {
        this.sendingMessage = false;
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: err.error?.message || 'Failed to send message. Please try again.',
          confirmButtonColor: '#4c1d95',
        });
      }
    });
  }

  closeModal() {
    this.showSuccessModal = false;
  }

  get f() {
    return this.contactForm.controls;
  }
}

