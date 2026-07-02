import {
  Injectable,
  signal,
  computed,
  effect,
  PLATFORM_ID,
  Inject,
  NgZone,
  inject,
} from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Router } from '@angular/router';

export interface CartItem {
  id: number;
  title: string;
  price: number;
  thumbnail: string;
  quantity: number;
  size?: string;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private router = inject(Router);
  private ngZone = inject(NgZone);

  // 1. Start with an empty array
  items = signal<CartItem[]>([]);

  total = computed(() => this.items().reduce((sum, i) => sum + i.price * i.quantity, 0));
  itemCount = computed(() => this.items().reduce((sum, i) => sum + i.quantity, 0));

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    // 2. Load from storage immediately when the browser starts
    if (isPlatformBrowser(this.platformId)) {
      const savedData = this.loadFromStorage();
      this.items.set(savedData);
    }

    // 3. Auto-save to localStorage whenever items change
    effect(() => {
      if (isPlatformBrowser(this.platformId)) {
        localStorage.setItem('cart', JSON.stringify(this.items()));
      }
    });
  }

  private loadFromStorage(): CartItem[] {
    try {
      if (!isPlatformBrowser(this.platformId)) return [];
      const saved = localStorage.getItem('cart');
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Error loading cart from storage', error);
      return [];
    }
  }

  addToCart(product: CartItem) {
    if (isPlatformBrowser(this.platformId)) {
      const isLoggedIn = localStorage.getItem('username');

      if (!isLoggedIn) {
        alert('Please login first to add items to your cart.');
        this.ngZone.run(() => {
          this.router.navigate(['/login']);
        });
        return;
      }
    }

    const existing = this.items().find((i) => i.id === product.id);
    if (existing) {
      this.items.update((items) =>
        items.map((i) => (i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)),
      );
    } else {
      this.items.update((items) => [...items, { ...product, quantity: 1 }]);
    }
  }

  remove(id: number) {
    this.items.update((items) => items.filter((i) => i.id !== id));
  }

  updateQty(id: number, qty: number) {
    if (qty < 1) {
      this.remove(id);
      return;
    }
    this.items.update((items) => items.map((i) => (i.id === id ? { ...i, quantity: qty } : i)));
  }

  clear() {
    this.items.set([]);
  }
}
