import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContactService } from '../../services/contact/contact.service';
import Swal from 'sweetalert2';

interface ContactMessage {
  _id: string;
  fullName: string;
  email: string;
  category: string;
  message: string;
  createdAt: string;
}

@Component({
  selector: 'app-contact-messages',
  standalone: true,
  imports: [CommonModule],
  providers: [ContactService],
  templateUrl: './contact-messages.component.html',
})
export class ContactMessagesComponent implements OnInit {
  messages: ContactMessage[] = [];
  loading = false;

  constructor(private contactService: ContactService) {}

  ngOnInit(): void {
    this.loadMessages();
  }

  loadMessages(): void {
    this.loading = true;
    this.contactService.getMessages().subscribe({
      next: (response) => {
        this.messages = response.data;
        this.loading = false;
      },
      error: (error) => {
        console.log('Error loading messages:', error);
        this.loading = false;
      },
    });
  }

  deleteMessage(id: string): void {
    Swal.fire({
      title: 'Delete Message',
      text: 'Are you sure you want to delete this message?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4c1d95',
      cancelButtonColor: '#f59e0b',
      confirmButtonText: 'Delete',
      cancelButtonText: 'Cancel',
    }).then((result) => {
      if (result.isConfirmed) {
        this.contactService.deleteMessage(id).subscribe({
          next: () => {
            this.messages = this.messages.filter((m) => m._id !== id);
            Swal.fire({
              icon: 'success',
              title: 'Deleted',
              text: 'Message deleted successfully',
              confirmButtonColor: '#4c1d95',
            });
          },
          error: (error) => {
            console.log('Error deleting message:', error);
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to delete message',
              confirmButtonColor: '#4c1d95',
            });
          },
        });
      }
    });
  }

  getCategoryLabel(category: string): string {
    const labels: { [key: string]: string } = {
      delivery: 'Delivery',
      support: 'Support',
      profile: 'Profile',
      careers: 'Careers',
      another: 'Other',
      general: 'General',
      order: 'Order',
      product: 'Product',
      complaint: 'Complaint',
      other: 'Other',
    };
    return labels[category] || category;
  }

  formatDate(dateString: string): string {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
}