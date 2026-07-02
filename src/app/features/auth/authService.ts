import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../cardService/cardServices';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private cartService = inject(CartService);
  private router = inject(Router);

  logout() {
    // 1. Remove the user data from storage
    localStorage.removeItem('username');
    localStorage.removeItem('token');

    // 2. Clear the cart signal
    // Your CartService effect will automatically sync this to localStorage
    this.cartService.clear();

    // 3. Move the user back to the login page
    this.router.navigate(['/login']);
  }
}
