import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem, Order } from '../models/product';
@Injectable({ providedIn: 'root' })
export class OrderService {
  private api = 'http://localhost:8080/api/orders';
  constructor(private http: HttpClient) {}
  checkout(data: {customerName:string; email:string; address:string; items:CartItem[]}): Observable<Order> { return this.http.post<Order>(`${this.api}/checkout`, data); }
  getOrders(): Observable<Order[]> { return this.http.get<Order[]>(this.api); }
}
