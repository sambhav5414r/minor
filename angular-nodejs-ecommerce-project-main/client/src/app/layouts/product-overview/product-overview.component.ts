import { Component, ChangeDetectorRef, OnInit } from '@angular/core';
import { ProductService } from '../../services/product/product.service';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { Product } from '../../interfaces/product';
import { UserServiceService } from '../../services/user/user-service.service';
import { CountService } from '../../services/count/count.service';
import Swal from 'sweetalert2';
import { LoadingSpinnerComponent } from '../../components/loading-spinner/loading-spinner.component';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-product-overview',
  standalone: true,
  imports: [LoadingSpinnerComponent, RouterModule, DecimalPipe],
  providers: [ProductService, UserServiceService],
  templateUrl: './product-overview.component.html',
  styles: ``
})

export class ProductOverviewComponent {

  id: any;
  product: Product | undefined;
  primaryImage = '';
  availability = '';
  stock = 0;
  recommendationProduct: any[] = [];
  isLoading = true;
  sizes = new Set<string>();
  wishListBtn = false;
  wishListStates = new Map<string, boolean>();
  quantity = 1;

  constructor(myRoute: ActivatedRoute, private productService: ProductService, private userService: UserServiceService, private localStorage: LocalStorageService, private cdr: ChangeDetectorRef, private countService: CountService) {
    this.id = myRoute.snapshot.params['id'];
  }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    this.productService.getProductById(this.id).subscribe({
      next: (data) => {
        this.product = data;
        this.stock = data.stock;
        this.isLoading = false;

        const products: any = this.localStorage.getItem('wishList');
        if (this.product) {
          if (products && products.some((prod: any) => prod._id === this.product?._id)) {
            this.wishListBtn = true;
          }
        }
        this.loadRelatedProducts();
      },
      error: (error) => console.error(error)
    })

  }

  loadRelatedProducts() {
    this.productService.getAllProducts(1, 50).subscribe({
      next: (data: any) => {
        const allProducts = data.products || [];
        const currentCategory = this.product?.category;
        
        if (currentCategory) {
          this.recommendationProduct = allProducts
            .filter((p: any) => p.category === currentCategory && p._id !== this.product?._id)
            .slice(0, 4);
        } else {
          this.recommendationProduct = allProducts.slice(0, 4);
        }
        
        const wishlist: any = this.localStorage.getItem('wishList') || [];
        this.recommendationProduct.forEach((prod: any) => {
          this.wishListStates.set(prod._id, wishlist.some((w: any) => w._id === prod._id) || false);
        });
      },
      error: (error) => console.error(error)
    });
  }

  activeImage(image: string) {
    this.primaryImage = image;
  }

  checkAvailability(): boolean {
    if (this.stock > 0) {
      return true;
    }
    return false;
  }

  addToCart() {
    if (!this.stock) {
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'There is no enough quantity in the stock!',
      });
      return;
    }
    
    const qty = this.quantity;
    const productId = this.id;
    console.log('Adding to cart - Product ID:', productId, 'Quantity:', qty);
    
    // Add items one by one sequentially
    this.addItemsSequentially(productId, qty);
    
    Swal.fire({
      icon: 'success',
      title: 'Great!',
      text: `Product Added To Your Cart Successfully (${qty} items)`
    })
  }
  
  private addItemsSequentially(productId: string, qty: number) {
    const addOne = (index: number) => {
      if (index >= qty) {
        this.countService.setProduct();
        return;
      }
      
      console.log('Adding item', index + 1, 'of', qty);
      this.userService.addCart(productId, 1).subscribe({
        next: (data) => { 
          console.log('Item', index + 1, 'added');
        },
        error: (error) => console.error('Cart add error:', error),
        complete: () => {
          this.cdr.detectChanges();
          addOne(index + 1);
        }
      });
    };
    
    addOne(0);
  }

  addRelatedToCart(prodId: string) {
    this.userService.addCart(prodId).subscribe({
      next: (data) => { },
      error: (error) => console.error(error)
    });
    Swal.fire({
      icon: 'success',
      title: 'Great!',
      text: 'Product Added To Your Cart Successfully'
    })
  }

  toggleRelatedWishlist(prodId: string) {
    const current = this.wishListStates.get(prodId)!;
    this.wishListStates.set(prodId, !current);
    // Toggle in localStorage
    let products: any = this.localStorage.getItem('wishList') || [];
    if (!current) {
      // Add
      const prod = this.recommendationProduct.find((p: any) => p._id === prodId);
      if (prod) products.push(prod);
    } else {
      // Remove
      products = products.filter((p: any) => p._id !== prodId);
    }
    this.localStorage.setItem('wishList', products);
    this.countService.setWishlistCount(products.length);
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  getSizeFilters(sizeVal: string) {
    if (this.sizes.has(sizeVal)) {
      this.sizes.delete(sizeVal);
    } else {
      this.sizes.add(sizeVal);
    }
  }

  addProductToWishList() {
    let products: any;
    if (this.localStorage.getItem('wishList')) {
      products = this.localStorage.getItem('wishList');
      if (products.some((prod: any) => prod._id === this.product?._id)) {
        products = products.filter((prod: any) => prod._id !== this.product?._id);
      } else {
        products.push(this.product)
      }
      this.localStorage.setItem('wishList', products);
    } else {
      products = [];
      products.push(this.product);
      this.localStorage.setItem('wishList', products);
    }
  }

}