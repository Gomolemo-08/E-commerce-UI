import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NgIf, NgFor, CurrencyPipe } from '@angular/common';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, NgIf, NgFor, CurrencyPipe],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent {
  cartOpen = signal(false);

  constructor(public cartService: CartService) {}

  toggleCart(): void {
    this.cartOpen.update(v => !v);
  }

  removeItem(index: number): void {
    this.cartService.removeFromCart(index);
  }
}
