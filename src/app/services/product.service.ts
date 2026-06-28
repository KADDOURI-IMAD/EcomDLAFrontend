import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product, ProductResponse } from '../models/product';
@Injectable({ providedIn: 'root' })
export class ProductService {
  private api = 'http://localhost:8080/api/products';
  constructor(private http: HttpClient) {}
  getProducts(limit = 30, skip = 0): Observable<ProductResponse> { return this.http.get<ProductResponse>(`${this.api}?limit=${limit}&skip=${skip}`); }
  search(q: string): Observable<ProductResponse> { return this.http.get<ProductResponse>(`${this.api}/search?q=${q}`); }
  getProduct(id: number): Observable<Product> { return this.http.get<Product>(`${this.api}/${id}`); }
}
