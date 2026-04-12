import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  pages = [
    { label: 'Home', path: '/home' },
    { label: 'About Us', path: '/about' },
    { label: 'Services', path: '/services' },
    { label: 'Blog', path: '/blog' },
    { label: 'Contact', path: '/contact' }
  ];

  products = [
    { label: 'NovaSuite CRM', path: '/products/1' },
    { label: 'CloudGuard Security', path: '/products/2' },
    { label: 'DataPulse Analytics', path: '/products/3' },
    { label: 'AutoFlow AI', path: '/products/4' }
  ];
}
