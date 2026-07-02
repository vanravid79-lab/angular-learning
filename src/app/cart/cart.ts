import { Component, inject, signal } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { CartService } from '../cardService/cardServices';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {
  cart = inject(CartService);

  // Use a signal or simple variable to track the selected bank
  selectedBank = signal<string | null>(null);

  // Data for Cambodian Banks
  banks = [
    { id: 'aba', name: 'ABA Bank', logo: '/aba.jpg' },
    { id: 'acleda', name: 'ACLEDA', logo: '/aclda.jpg' },
    { id: 'wing', name: 'Wing Bank', logo: '/wing.jpg' },
    { id: 'masterCard', name: 'Bakong', logo: '/mcard.jpg' },
  ];

  selectBank(bankId: string) {
    this.selectedBank.set(bankId);
  }

  // Combined single method for Checkout
  proceedToCheckout() {
    if (!this.selectedBank()) {
      alert('Please select a bank to proceed with payment.');
      return;
    }

    // Success logic
    alert(`Success! Your order is placed via ${this.selectedBank()?.toUpperCase()}. 🎉`);
    this.cart.clear();
    this.selectedBank.set(null); // Reset after success
  }
}
