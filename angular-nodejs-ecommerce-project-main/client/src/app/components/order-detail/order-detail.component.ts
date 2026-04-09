import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import Swal from 'sweetalert2';
import { OrderService } from '../../services/order/order.service';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ProfileService } from '../../services/profile/profile.service';

@Component({
  selector: 'app-order-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, LoadingSpinnerComponent, SidebarComponent],
  templateUrl: './order-detail.component.html',
  styleUrl: './order-detail.component.css',
  providers: [OrderService],
})
export class OrderDetailComponent {
  selectedOrder: any = {};
  products: any = [];
  orderId: any;
  userInfo: any = {};
  isLoading = true;


  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private order: OrderService,
    private profileService: ProfileService
  ) {
    this.orderId = this.route.snapshot.params['id'];
    console.log(this.orderId);
  }

  getImageUrl(images: any): string {
    if (!images || !Array.isArray(images) || images.length === 0 || !images[0]) {
      return '/assets/images/bedroom.png';
    }
    const img = images[0];
    if (img.startsWith('data:image') || img.startsWith('http')) {
      return img;
    }
    return 'data:image/png;base64,' + img;
  }

  ngOnInit(): void {
    this.order.getOrderById(this.orderId).subscribe({
      next: (order) => {
        this.selectedOrder = order.order;
        this.products = order.products;
        this.isLoading = false;
      },
      error: (error) => {
        console.error(error);
        this.isLoading = false;
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: 'Failed to load order details.',
          confirmButtonColor: '#4c1d95',
        });
      },
    });

    this.profileService.getProfile().subscribe({
      next: (data: any) => {
        if (data.image && !data.image.includes('uxwing')) {
          data.image = 'data:image/png;base64,' + data.image;
        }
        this.userInfo = data;
      },
      error: (error) => console.error(error)
    })
  }

  cancelOrder(id: string) {
    Swal.fire({
      title: 'Are you sure?',
      text: 'You want to cancel this order!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it!',
      cancelButtonText: 'No, keep it',
      confirmButtonColor: '#dc2626',
      cancelButtonColor: '#4b5563',
    }).then((result) => {
      if (result.isConfirmed) {
        this.order.deleteOrder(this.orderId).subscribe({
          next: () => {
            Swal.fire('Cancelled!', 'Your order has been cancelled.', 'success');
            this.router.navigate(['/order-history']);
          },
          error: (error) => {
            console.error(error);
            Swal.fire('Error!', 'Failed to cancel order.', 'error');
          },
        });
      }
    });
  }
}
