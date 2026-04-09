import { Component, Input, OnInit, OnDestroy } from '@angular/core';
import { RouterModule } from '@angular/router';
import { UserServiceService } from '../../services/user/user-service.service';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { CountService } from '../../services/count/count.service';
import Swal from 'sweetalert2';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [RouterModule],
  providers: [UserServiceService, LocalStorageService],
  templateUrl: './product-card.component.html',
  styles: ``,
})
export class ProductCardComponent implements OnInit, OnDestroy {
  @Input() product: any;
  wishListBtn = false;
  private destroy$ = new Subject<void>();

  constructor(private userService: UserServiceService, private localStorage: LocalStorageService, private countService: CountService) { }

  ngOnInit(): void {
    const products: any[] = this.localStorage.getItem('wishList') || [];
    if (this.product) {
      if (products.some((prod: any) => prod._id === this.product._id)) {
        this.wishListBtn = true;
      }
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onProductClick(event: Event) {
    if (this.product?.externalLink && this.product.externalLink.trim() !== '') {
      event.preventDefault();
      event.stopPropagation();
      window.open(this.product.externalLink, '_blank');
    }
  }

  addToCart() {
    if (!this.product?.stock) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'There is no enough quantity in the stock!',
      });
      return;
    }
    this.userService.addCart(this.product._id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => {
          this.countService.setProduct();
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

  addProductToWishList() {
    const wishList: any[] = this.localStorage.getItem('wishList') || [];
    const existingIndex = wishList.findIndex((prod: any) => prod._id === this.product._id);
    
    if (existingIndex >= 0) {
      wishList.splice(existingIndex, 1);
      this.wishListBtn = false;
    } else {
      wishList.push(this.product);
      this.wishListBtn = true;
    }
    this.localStorage.setItem('wishList', wishList);
    this.countService.setWishlistCount(wishList.length);
  }
}
