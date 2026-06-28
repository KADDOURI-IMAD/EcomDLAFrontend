import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Order } from '../../models/product';
import { OrderService } from '../../services/order.service';
@Component({ selector:'app-orders', standalone:true, imports:[CommonModule], templateUrl:'./orders.component.html' })
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  constructor(private orderService: OrderService) {}
  ngOnInit() { this.orderService.getOrders().subscribe(o => this.orders = o); }
}
