import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart.service';
@Component({ selector:'app-cart', standalone:true, imports:[CommonModule, RouterLink], templateUrl:'./cart.component.html' })
export class CartComponent {
  items$ = this.cart.items$;
  constructor(public cart: CartService) {}
  total(items: any[]) { return items.reduce((s, i) => s + i.price * i.quantity, 0); }
}
