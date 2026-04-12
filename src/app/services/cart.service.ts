import { Injectable, signal, computed } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({ providedIn: 'root' })
export class CartService {
  private cartItems = signal<Product[]>([]);

  // Expose cart as a readonly signal
  readonly items = this.cartItems.asReadonly();
  readonly count = computed(() => this.cartItems().length);
  readonly total = computed(() =>
    this.cartItems().reduce((sum, item) => sum + item.price, 0)
  );

  addToCart(product: Product): void {
    this.cartItems.update(items => [...items, { ...product }]);
  }

  removeFromCart(index: number): void {
    this.cartItems.update(items => items.filter((_, i) => i !== index));
  }

  clearCart(): void {
    this.cartItems.set([]);
  }
}
