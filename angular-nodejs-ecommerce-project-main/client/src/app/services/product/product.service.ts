import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Product } from '../../interfaces/product';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private API_URL = 'http://localhost:3000/api/products';

  constructor(private http: HttpClient) { }

  private getHeaders() {
    const token = localStorage.getItem('token');
    if (!token) {
      console.warn('No auth token found');
      return {};
    }
    return {
      headers: new HttpHeaders({
        'Authorization': `Bearer ${token}`
      })
    };
  }

  getAllProducts(page: number | undefined = undefined, limit: number | undefined = undefined) {
    return this.http.get<{
      products: Product[];
      currentPage: number;
      totalPages: number;
      totalProducts: number;
    }>(`${this.API_URL}?page=${page || 1}&limit=${limit || 10}`);
  }

  getProductById(id: string) {
    return this.http.get<Product>(`${this.API_URL}/${id}`);
  }

  createProduct(product: any) {
    return this.http.post(this.API_URL, product, this.getHeaders());
  }

  updateProduct(id: string, product: any) {
    return this.http.put(`${this.API_URL}/${id}`, product, this.getHeaders());
  }

  deleteProduct(id: string) {
    return this.http.delete(`${this.API_URL}/${id}`, this.getHeaders());
  }

  decreaseStock(products: { id: string; count: number }[]) {
    return this.http.post(`${this.API_URL}/decrease-stock`, { products });
  }

  uploadProductImage(data: FormData) {
    console.log(data);
    const token = localStorage.getItem('token');
    return this.http.patch(`${this.API_URL}/updateImage`, data, {
      headers: new HttpHeaders({ 'Authorization': `Bearer ${token}` })
    });
  }

  getChartsProducts() {
    return this.http.get(`${this.API_URL}/product-counts-by-brand`);
  }
}
