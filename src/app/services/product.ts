import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models/product';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  private apiUrl: string = 'https://dummyjson.com';

  constructor(private http: HttpClient) { }

  // all products
  getProducts(page: number = 1, limit: number = 12) {
    const skip = (page - 1) * limit;
    return this.http.get<{ products: Product[], total: number }>(
      `${this.apiUrl}/products?limit=${limit}&skip=${skip}`
    )
  }

  // only one product by id
  getProductById(id: number) {
    return this.http.get<Product>(
      `${this.apiUrl}/products/${id}`)
  }

  // get all categories
  getCategories() {
    return this.http.get<Category[]>(
      `${this.apiUrl}/products/categories`);
  }

  // get products by category
  getProductByCategory(slug: string, page: number = 1, limit: number = 12) {
    const skip = (page - 1) * limit;
    return this.http.get<{ products: Product[]; total: number }>(
      `${this.apiUrl}/products/category/${slug}?limit=${limit}&skip=${skip}`,
    );
  }

  // search products by name
  searchProduct(query: string, page: number = 1, limit: number = 12) {
    const skip = (page - 1) * limit;
    return this.http.get<{ products: Product[]; total: number }>(
      `${this.apiUrl}/products/search?q=${query}&limit=${limit}&skip=${skip}`,
    );
  }
}
