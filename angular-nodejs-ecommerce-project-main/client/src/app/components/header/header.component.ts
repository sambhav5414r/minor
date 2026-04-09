import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterModule, Router, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';
import { filter, Subject, takeUntil } from 'rxjs';
import { CountService } from '../../services/count/count.service';
import { UserServiceService } from '../../services/user/user-service.service';
import { LocalStorageService } from '../../services/local-storage/local-storage.service';
@Component({
  selector: 'app-header',
  standalone: true,
  providers: [UserServiceService],
  imports: [RouterModule, CommonModule],
  templateUrl: './header.component.html',
  styles: `
    @keyframes logo-fade {
      0%, 100% { opacity: 1; }
      50% { opacity: 0.5; }
    }
    .logo-fade {
      animation: logo-fade 2s ease-in-out infinite;
    }
  `,
})
export class HeaderComponent implements OnInit {
  toggleBurgerMenu = false;
  private destroy$ = new Subject<void>();

  constructor(
    private countService: CountService,
    private userService: UserServiceService,
    private router: Router,
    private localStorage: LocalStorageService
  ) {}
  data: number = 0;
  wishlistCount: number = 0;

  ngOnInit(): void {
    this.countService.selectedProduct.subscribe((value) => {
      this.data = value;
    });

    this.countService.selectedWishlist.subscribe((value) => {
      this.wishlistCount = value;
    });
    
    this.updateWishlistCount();
    
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntil(this.destroy$)
      )
      .subscribe(() => {
        this.closeMenu();
        this.updateWishlistCount();
      });
  }

  updateWishlistCount() {
    const wishlist: any[] = this.localStorage.getItem('wishList') || [];
    this.wishlistCount = wishlist.length;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  toggleMenu() {
    this.toggleBurgerMenu = !this.toggleBurgerMenu;
  }

  closeMenu() {
    this.toggleBurgerMenu = false;
  }


  isAuthenticated() {
    return this.userService.isLoggedIn();
  }
}
