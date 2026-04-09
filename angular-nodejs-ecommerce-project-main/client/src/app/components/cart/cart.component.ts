import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserServiceService } from '../../services/user/user-service.service';
import { CountService } from '../../services/count/count.service';
import { RouterLink } from '@angular/router';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import { Subject, takeUntil } from 'rxjs';
import Swal from 'sweetalert2';

interface Item {
  _id: string;
  name: string;
  price: number;
  desc: string;
  stock: number;
  image: string;
  count: number;
}

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterLink, LoadingSpinnerComponent],
  providers: [UserServiceService],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent implements OnInit, OnDestroy {
  totalPrice: number = 0;
  fakeItems: Item[] = [];
  isLoading = true;
  private destroy$ = new Subject<void>();

  constructor(
    private userService: UserServiceService,
    private countService: CountService
  ) {
    this.userService.getCart()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          this.fakeItems = data?.data || [];
          this.calculateTotalPrice();
          this.isLoading = false;
        },
        error: (error) => {
          console.error(error);
          this.fakeItems = [];
          this.isLoading = false;
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Failed to load cart. Please try again.',
            confirmButtonColor: '#4c1d95',
          });
        },
      });
  }

  ngOnInit(): void {
    this.calculateTotalPrice();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  decreaseQuantity(item: any) {
    if (item.count > 1) {
      item.count--;
      const remove = {
        productId: item._id,
        type: 'remove',
      };
      this.userService.deleteCart(remove)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => { },
          error: (error) => {
            console.error(error);
            item.count++;
            Swal.fire({
              icon: 'error',
              title: 'Error',
              text: 'Failed to update quantity.',
              confirmButtonColor: '#4c1d95',
            });
          },
        });
    }
    this.calculateTotalPrice();
  }

  calculateTotalPrice() {
    if (!this.fakeItems || this.fakeItems.length === 0) {
      this.totalPrice = 0;
      return;
    }
    this.totalPrice = this.fakeItems.reduce((sum, item) => {
      return sum + (item.count * item.price);
    }, 0);
  }

  increaseQuantity(item: any) {
    if (item.count >= item.stock) {
      Swal.fire({
        icon: 'warning',
        title: 'Out of Stock',
        text: 'Cannot add more items. Stock limit reached.',
        confirmButtonColor: '#4c1d95',
      });
      return;
    }
    this.userService.addCart(item._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          item.count++;
          this.calculateTotalPrice();
        },
        error: (error) => {
          console.error(error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Failed to add item.',
            confirmButtonColor: '#4c1d95',
          });
        },
      });
  }

  removeItem(item: any) {
    Swal.fire({
      title: 'Remove Item',
      text: `Are you sure you want to remove "${item.name}" from your cart?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4c1d95',
      cancelButtonColor: '#f59e0b',
      confirmButtonText: 'Remove',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        const index = this.fakeItems.indexOf(item);
        if (index > -1) {
          this.fakeItems.splice(index, 1);
          const remove = {
            productId: item._id,
            type: 'removeAll',
          };
          this.userService.deleteCart(remove)
            .pipe(takeUntil(this.destroy$))
            .subscribe({
              next: () => {
                this.countService.setProduct();
                this.calculateTotalPrice();
                Swal.fire({
                  icon: 'success',
                  title: 'Removed',
                  text: 'Item removed from cart',
                  confirmButtonColor: '#4c1d95',
                  timer: 1500
                });
              },
              error: (error) => {
                console.error(error);
                Swal.fire({
                  icon: 'error',
                  title: 'Error',
                  text: 'Failed to remove item.',
                  confirmButtonColor: '#4c1d95',
                });
              },
            });
        }
        this.calculateTotalPrice();
      }
    });
  }
}
