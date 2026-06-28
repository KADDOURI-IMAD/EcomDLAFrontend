import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Product } from '../../models/product';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';
@Component({ selector:'app-product-detail', standalone:true, imports:[CommonModule, RouterLink], templateUrl:'./product-detail.component.html' })
export class ProductDetailComponent implements OnInit {
  product?: Product;
  constructor(private route: ActivatedRoute, private productService: ProductService, private cart: CartService) {}
  ngOnInit() { const id = Number(this.route.snapshot.paramMap.get('id')); this.productService.getProduct(id).subscribe(p => this.product = p); }
  add() { if (this.product) { this.cart.add(this.product); alert('Added to cart'); } }
}
