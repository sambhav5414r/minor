import { Component, OnInit, NgZone, ViewChild, ElementRef } from '@angular/core';
import Splide from '@splidejs/splide';
import { RouterLink, Router, ActivatedRoute } from '@angular/router';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { UserServiceService } from '../../services/user/user-service.service';
import { ProductService } from '../../services/product/product.service';
import { Product } from '../../interfaces/product';
import { CommonModule } from '@angular/common';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, CommonModule],
  templateUrl: './home.component.html',
  styles: `
    @keyframes drive-truck {
      0% { transform: translateX(0); }
      50% { transform: translateX(30px); }
      100% { transform: translateX(0); }
    }
    @keyframes wallet-money {
      0% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
      25% { transform: translateY(3px) rotate(10deg) scale(0.9); opacity: 1; }
      50% { transform: translateY(8px) rotate(0deg) scale(0.5); opacity: 0; }
      51% { transform: translateY(-10px) rotate(0deg) scale(0.5); opacity: 0; }
      75% { transform: translateY(0) rotate(-10deg) scale(0.9); opacity: 1; }
      100% { transform: translateY(0) rotate(0deg) scale(1); opacity: 1; }
    }
    @keyframes wallet-shake {
      0%, 100% { transform: rotate(0deg); }
      25% { transform: rotate(-3deg); }
      75% { transform: rotate(3deg); }
    }
    ::ng-deep .truck-animation {
      display: inline-block;
    }
    ::ng-deep .group:hover .truck-animation {
      animation: drive-truck 1s ease-in-out infinite;
    }
    ::ng-deep .group:hover .money-icon {
      animation: wallet-money 1.2s ease-in-out infinite;
    }
    ::ng-deep .group:hover .wallet-icon {
      animation: wallet-shake 1.2s ease-in-out infinite;
    }
    @keyframes zoom-in-out {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.3); }
    }
    ::ng-deep .group:hover .support-icon {
      animation: zoom-in-out 0.8s ease-in-out infinite;
    }
    @keyframes category-zoom-pulse {
      0%, 100% { transform: scale(1); }
      50% { transform: scale(1.15); }
    }
    ::ng-deep .category-animate {
      animation: category-zoom-pulse 0.5s ease-in-out 2;
    }
  `
})
export class HomeComponent implements OnInit {

  @ViewChild('newArrivalsContainer', { static: false }) newArrivalsContainer!: ElementRef;

  products: Product[] = [];
  newArrivals: Product[] = [];
  loading = true;
  activeCategory: string = '';

  constructor(
    private localStorage: LocalStorageService,
    private router: Router,
    private route: ActivatedRoute,
    private userService: UserServiceService,
    private productService: ProductService,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    this.loadProducts();
    this.route.queryParams.subscribe(params => {
      if (params['category']) {
        this.activeCategory = params['category'];
        this.ngZone.run(() => {
          setTimeout(() => {
            this.scrollToCategory();
            this.triggerCategoryAnimation();
          }, 100);
        });
      }
    });
  }

  scrollToCategory() {
    const element = document.getElementById('shop-by-category');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  triggerCategoryAnimation() {
    if (!this.activeCategory) return;
    
    const categoryMap: { [key: string]: string } = {
      'Bedroom': 'bedroom',
      'Matrass': 'matrass',
      'Outdoor': 'outdoor',
      'Sofa': 'sofa',
      'Kitchen': 'kitchen',
      'Living room': 'living-room'
    };
    
    const targetId = categoryMap[this.activeCategory] || this.activeCategory.toLowerCase();
    
    this.ngZone.run(() => {
      setTimeout(() => {
        const element = document.getElementById('category-' + targetId);
        console.log('Looking for:', 'category-' + targetId, 'Found:', element);
        if (element) {
          element.classList.add('category-animate');
          setTimeout(() => {
            element.classList.remove('category-animate');
          }, 1000);
        }
      }, 100);
    });
  }

  loadProducts(): void {
    this.productService.getAllProducts(1, 50).subscribe({
      next: (data: any) => {
        this.products = (data.products || []).slice(0, 16);
        this.newArrivals = [...this.products].slice(0, 20);
        this.loading = false;
        setTimeout(() => this.initSplide(), 100);
      },
      error: (error) => {
        console.error('Error loading products:', error);
        this.loading = false;
      }
    });
  }

  getNewArrivalImage(product: Product): string {
    if (product.images && product.images.length > 0) {
      const img = product.images[0];
      if (img.startsWith('./assets/')) {
        return img.replace('./assets/', '/assets/');
      }
      return img;
    }
    return '/assets/images/product-chair.png';
  }

  scrollNewArrivals(direction: 'left' | 'right'): void {
    const container = this.newArrivalsContainer?.nativeElement;
    if (container) {
      const scrollAmount = 280;
      container.scrollBy({
        left: direction === 'right' ? scrollAmount : -scrollAmount,
        behavior: 'smooth'
      });
    }
  }

  initSplide() {
    if (typeof Splide !== 'undefined') {
      let splide = new Splide(".splide", {
        type: "loop",
        focus: 0,
        gap: "1rem",
        perPage: 4,
        breakpoints: {
          640: {
            perPage: 2,
          },
          480: {
            perPage: 1,
          },
        },
      });
      splide.mount();
      
      let newArrivalSplide = new Splide("#newArrivalsSlider", {
        type: "loop",
        focus: 0,
        gap: "1rem",
        perPage: 4,
        pagination: true,
        arrows: true,
        breakpoints: {
          640: {
            perPage: 2,
          },
          480: {
            perPage: 1,
          },
        },
      });
      newArrivalSplide.mount();
    }
  }

  addToWishlist(product: any) {
    const added = this.localStorage.addToWishlist(product);
    if (added) {
      Swal.fire({
        icon: 'success',
        title: 'Added to Wishlist!',
        text: `${product.name} has been added to your wishlist.`,
        confirmButtonText: 'View Wishlist',
        showCancelButton: true,
        cancelButtonText: 'Continue Shopping'
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/wishlist']);
        }
      });
    } else {
      Swal.fire({
        icon: 'info',
        title: 'Already in Wishlist',
        text: `${product.name} is already in your wishlist.`,
        confirmButtonText: 'View Wishlist',
        showCancelButton: true,
        cancelButtonText: 'Continue Shopping'
      }).then((result) => {
        if (result.isConfirmed) {
          this.router.navigate(['/wishlist']);
        }
      });
    }
  }

  isInWishlist(productId: string): boolean {
    return this.localStorage.isInWishlist(productId);
  }

  addToCart(productId: string) {
    this.userService.addCart(productId).subscribe({
      next: () => {
        Swal.fire({
          icon: 'success',
          title: 'Added to Cart!',
          text: 'Product has been added to your cart.',
          confirmButtonText: 'View Cart',
          showCancelButton: true,
          cancelButtonText: 'Continue Shopping'
        }).then((result) => {
          if (result.isConfirmed) {
            this.router.navigate(['/cart']);
          }
        });
      },
      error: (error) => {
        let errorMsg = 'Failed to add to cart';
        if (error.error?.message) {
          errorMsg = error.error.message;
        } else if (error.error?.error) {
          errorMsg = error.error.error;
        }
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: errorMsg,
        });
      }
    });
  }

  getProductImage(product: Product): string {
    if (product.images && product.images.length > 0) {
      const img = product.images[0];
      if (img.startsWith('./assets/')) {
        return img.replace('./assets/', '/assets/');
      }
      return img;
    }
    return '/assets/images/product-chair.png';
  }

  getOriginalPrice(price: number): number {
    return price * 10;
  }

  getDiscount(price: number): number {
    return Math.round((1 - price / this.getOriginalPrice(price)) * 100);
  }
}
