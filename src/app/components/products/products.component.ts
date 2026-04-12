import { Component, OnInit } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgFor, RouterLink, CurrencyPipe],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent implements OnInit {
  products: Product[] = [];
  toastMessage = '';
  showToast = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.products = this.productService.getAll();
  }

  addToCart(product: Product): void {
    this.cartService.addToCart(product);
    this.toastMessage = `${product.name} added to cart!`;
    this.showToast = true;
    setTimeout(() => (this.showToast = false), 2500);
  }

  onImgError(event: Event, emoji: string): void {
    const el = event.target as HTMLElement;
    const parent = el.parentElement;
    if (parent) {
      parent.innerHTML = `<span style="font-size:4rem;">${emoji}</span>`;
    }
  }
}
