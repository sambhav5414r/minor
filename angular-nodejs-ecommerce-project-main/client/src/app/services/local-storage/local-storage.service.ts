import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LocalStorageService {

  constructor() { }

  setItem(key: string, value: any) {
    localStorage.setItem(key, JSON.stringify(value));
  }

  getItem<T>(key: string): T | null {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) as T : null;
  }

  removeItem(key: string) {
    localStorage.removeItem(key);
  }

  clear() {
    localStorage.clear();
  }

  // Wishlist methods
  addToWishlist(product: any) {
    let wishlist = this.getItem<any[]>('wishList') || [];
    // Check if product already exists in wishlist
    const exists = wishlist.some((p: any) => p._id === product._id);
    if (!exists) {
      wishlist.push(product);
      this.setItem('wishList', wishlist);
    }
    return !exists; // Returns true if added, false if already exists
  }

  removeFromWishlist(productId: string) {
    let wishlist = this.getItem<any[]>('wishList') || [];
    wishlist = wishlist.filter((p: any) => p._id !== productId);
    this.setItem('wishList', wishlist);
  }

  isInWishlist(productId: string): boolean {
    const wishlist = this.getItem<any[]>('wishList') || [];
    return wishlist.some((p: any) => p._id === productId);
  }

}
