import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { OrderService } from '../../services/order.service';
@Component({ selector:'app-checkout', standalone:true, imports:[CommonModule, FormsModule], templateUrl:'./checkout.component.html' })
export class CheckoutComponent {
  customerName=''; email=''; address=''; message=''; items:any[]=[];
  constructor(private cart: CartService, private orderService: OrderService, private router: Router) { this.cart.items$.subscribe(i => this.items = i); }
  submit() { this.orderService.checkout({ customerName:this.customerName, email:this.email, address:this.address, items:this.items }).subscribe(() => { this.cart.clear(); this.router.navigateByUrl('/orders'); }); }
}
