import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models/product';
@Injectable({ providedIn: 'root' })
export class CartService {
  private key = 'cart';
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.load());
  items$ = this.itemsSubject.asObservable();
  private load(): CartItem[] { return JSON.parse(localStorage.getItem(this.key) || '[]'); }
  private save(items: CartItem[]) { localStorage.setItem(this.key, JSON.stringify(items)); this.itemsSubject.next(items); }
  add(product: Product) { const items = this.load(); const found = items.find(i => i.productId === product.id); found ? found.quantity++ : items.push({ productId: product.id, title: product.title, price: product.price, quantity: 1, thumbnail: product.thumbnail }); this.save(items); }
  update(productId: number, quantity: number) { this.save(this.load().map(i => i.productId === productId ? { ...i, quantity } : i).filter(i => i.quantity > 0)); }
  clear() { this.save([]); }
  total() { return this.load().reduce((s, i) => s + i.price * i.quantity, 0); }
}
