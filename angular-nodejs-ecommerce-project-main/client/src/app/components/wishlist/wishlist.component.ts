import { Component, OnDestroy } from '@angular/core';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { LoadingSpinnerComponent } from '../loading-spinner/loading-spinner.component';
import Swal from 'sweetalert2';
import { UserServiceService } from '../../services/user/user-service.service';
import { SidebarComponent } from '../sidebar/sidebar.component';
import { ProfileService } from '../../services/profile/profile.service';
import { CountService } from '../../services/count/count.service';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [LoadingSpinnerComponent, SidebarComponent],
  providers: [LocalStorageService],
  templateUrl: './wishlist.component.html',
  styles: ``
})
export class WishlistComponent implements OnDestroy {
  products: any[] = [];
  isLoading = true;
  userInfo: any = {};
  private destroy$ = new Subject<void>();

  constructor(private localStorage: LocalStorageService, private userService: UserServiceService, private profileService: ProfileService, private countService: CountService) { }

  ngOnInit(): void {
    const storedProducts = this.localStorage.getItem('wishList');
    this.products = Array.isArray(storedProducts) ? storedProducts : [];
    this.profileService.getProfile()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (data: any) => {
          if (data?.image) {
            const defaultImage = 'https://uxwing.com/wp-content/themes/uxwing/download/peoples-avatars/default-profile-picture-grey-male-icon.png';
            if (!data.image.includes(defaultImage)) {
              data.image = 'data:image/png;base64,' + data.image;
            }
          }
          this.userInfo = data;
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

  removeProduct(product: any) {
    Swal.fire({
      title: 'Remove Item',
      text: `Are you sure you want to remove "${product.name}" from your wishlist?`,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#4c1d95',
      cancelButtonColor: '#f59e0b',
      confirmButtonText: 'Remove',
      cancelButtonText: 'Cancel'
    }).then((result) => {
      if (result.isConfirmed) {
        this.products = this.products.filter((prod: any) => prod._id != product._id);
        this.localStorage.removeItem('wishList');
        this.localStorage.setItem('wishList', this.products);
        this.countService.setWishlistCount(this.products.length);
        Swal.fire({
          icon: 'success',
          title: 'Removed',
          text: 'Item removed from wishlist',
          confirmButtonColor: '#4c1d95',
          timer: 1500
        });
      }
    });
  }

  addToCart(product: any) {
    if (!product.stock) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'There is no enough quantity in the stock!',
      });
      return;
    }
    this.userService.addCart(product._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.countService.setProduct();
          this.removeProduct(product);
          Swal.fire({
            icon: 'success',
            title: 'Great!',
            text: 'Product Added To Your Cart Successfully'
          });
        },
        error: (error) => {
          console.error(error);
          Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Failed to add product to cart.',
            confirmButtonColor: '#4c1d95',
          });
        },
      });
  }
}
