import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
@Component({ selector:'app-product-list', standalone:true, imports:[CommonModule, FormsModule, RouterLink], templateUrl:'./product-list.component.html' })
export class ProductListComponent implements OnInit {
  products: Product[] = []; q = ''; loading = false;
  constructor(private productService: ProductService, private cart: CartService) {}
  ngOnInit() { this.load(); }
  load() { this.loading = true; this.productService.getProducts().subscribe(r => { this.products = r.products; this.loading = false; }); }
  search() { if (!this.q.trim()) return this.load(); this.loading = true; this.productService.search(this.q).subscribe(r => { this.products = r.products; this.loading = false; }); }
  add(p: Product) { this.cart.add(p); alert('Added to cart'); }
}
