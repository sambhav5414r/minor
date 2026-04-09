import { Component, OnInit } from '@angular/core';
import { ProductCardComponent } from '../../components/product-card/product-card.component';
import { ProductService } from '../../services/product/product.service';
import { Product } from '../../interfaces/product';
import { CommonModule } from '@angular/common';
import { LoadingSpinnerComponent } from '../../components/loading-spinner/loading-spinner.component';
import { ActivatedRoute, RouterModule } from '@angular/router';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [ProductCardComponent, CommonModule, LoadingSpinnerComponent, RouterModule],
  templateUrl: './catalog.component.html',
  providers: [ProductService],
  styles: ``
})
export class CatalogComponent implements OnInit {

  products: Product[] = [];
  filteredProducts: Product[] = [];
  paginatedProducts: Product[] = [];
  selectedCategories: string[] = [];
  minPrice = 0;
  maxPrice = 0;
  sizes = new Set<string>();
  sortToggle = false;
  isLoading = true;
  sortOrder: string = '';
  categories: { name: string; count: number }[] = [];

  // Pagination
  currentPage = 1;
  itemsPerPage = 9;
  totalPages = 0;

  constructor(
    private productService: ProductService,
    private route: ActivatedRoute
  ) { }

  ngOnInit(): void {
    window.scrollTo(0, 0);
    
    this.route.params.subscribe(params => {
      const category = params['category'];
      if (category) {
        this.selectedCategories = [category];
      }
    });

    this.productService.getAllProducts(1, 100).subscribe({
      next: (data: any) => {
        this.products = data.products || [];
        this.filteredProducts = [...this.products];
        this.extractCategories();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error("Error loading products:", error);
        this.products = [];
        this.filteredProducts = [];
        this.isLoading = false;
      }
    });
  }

  extractCategories() {
    const categoryMap = new Map<string, number>();
    this.products.forEach(product => {
      const count = categoryMap.get(product.category) || 0;
      categoryMap.set(product.category, count + 1);
    });
    this.categories = Array.from(categoryMap.entries()).map(([name, count]) => ({ name, count }));
  }

  isCategorySelected(category: string): boolean {
    return this.selectedCategories.includes(category);
  }

  onCategoryChange(event: Event) {
    const checkbox = event.target as HTMLInputElement;
    const category = checkbox.value;
    
    if (checkbox.checked) {
      this.selectedCategories.push(category);
    } else {
      this.selectedCategories = this.selectedCategories.filter(c => c !== category);
    }
    this.currentPage = 1;
    this.applyFilters();
  }

  clearCategories() {
    this.selectedCategories = [];
    this.applyFilters();
  }

  getMinPriceFilter(priceInput: any) {
    this.minPrice = priceInput.target.value ? parseFloat(priceInput.target.value) : 0;
  }

  getMaxPriceFilter(priceInput: any) {
    this.maxPrice = priceInput.target.value ? parseFloat(priceInput.target.value) : 0;
  }

  toggleSize(sizeVal: string) {
    if (this.sizes.has(sizeVal)) {
      this.sizes.delete(sizeVal);
    } else {
      this.sizes.add(sizeVal);
    }
  }

  clearSizes() {
    this.sizes.clear();
  }

  applyFilters() {
    let result = [...this.products];
    
    if (this.selectedCategories.length > 0) {
      result = result.filter(prod => this.selectedCategories.includes(prod.category));
    }
    
    if (this.minPrice > 0) {
      result = result.filter(prod => prod.price >= this.minPrice);
    }
    
    if (this.maxPrice > 0) {
      result = result.filter(prod => prod.price <= this.maxPrice);
    }
    
    if (this.sizes.size > 0) {
      result = result.filter(prod => 
        prod.size.some(size => this.sizes.has(size))
      );
    }

    if (this.sortOrder === 'Asc') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (this.sortOrder === 'Des') {
      result.sort((a, b) => b.name.localeCompare(a.name));
    }

    this.filteredProducts = result;
    this.totalPages = Math.ceil(this.filteredProducts.length / this.itemsPerPage);
    if (this.currentPage > this.totalPages) {
      this.currentPage = 1;
    }
    this.updatePaginatedProducts();
  }

  updatePaginatedProducts() {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    this.paginatedProducts = this.filteredProducts.slice(startIndex, endIndex);
  }

  goToPage(page: number) {
    if (page >= 1 && page <= this.totalPages) {
      this.currentPage = page;
      this.updatePaginatedProducts();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }

  getSort(order: string) {
    this.sortOrder = order;
    this.currentPage = 1;
    this.sortToggle = false;
    this.applyFilters();
  }

  get pagesArray(): number[] {
    return Array.from({ length: this.totalPages }, (_, i) => i + 1);
  }

  get startItem(): number {
    return (this.currentPage - 1) * this.itemsPerPage + 1;
  }

  get endItem(): number {
    return Math.min(this.currentPage * this.itemsPerPage, this.filteredProducts.length);
  }
}