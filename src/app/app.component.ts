import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { AsyncPipe } from '@angular/common';
import { CartService } from './services/cart.service';
@Component({ selector: 'app-root', standalone: true, imports: [RouterOutlet, RouterLink, AsyncPipe], template: `
<nav class="nav"><a routerLink="/" class="brand">ShopDummy</a><span></span><a routerLink="/cart">Cart</a><a routerLink="/orders">Orders</a></nav>
<main class="container"><router-outlet></router-outlet></main>` })
export class AppComponent { constructor(public cart: CartService) {} }
