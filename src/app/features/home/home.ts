import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../products/products';
import { Product } from '../../models/productModel';
import { RouterLink, Router } from '@angular/router';
import { LucideAngularModule, Star, ShoppingCart } from 'lucide-angular';
import { CartItem, CartService } from '../../cardService/cardServices';
import { SearchService } from '../../cardService/searchService'; // ✅ Import SearchService

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, LucideAngularModule, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomeComponent implements OnInit {
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private router = inject(Router);
  public searchService = inject(SearchService); // ✅ Inject it here

  readonly starIcon = Star;
  readonly cartIcon = ShoppingCart;

  products = signal<Product[]>([]);
  isLoading = signal<boolean>(true);

  // ✅ Computed signal: Automatically filters when products or search query changes
  filteredProducts = computed(() => {
    const query = this.searchService.query().toLowerCase().trim();
    if (!query) return this.products();

    return this.products().filter(
      (p) => p.title.toLowerCase().includes(query) || p.category?.toLowerCase().includes(query),
    );
  });

  ngOnInit() {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products.set(data);
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('API Error:', err);
        this.isLoading.set(false);
      },
    });
  }

  addToCart(product: Product, event: Event) {
    // ✅ 1. PREVENT BUBBLING: This stops the parent [routerLink] from firing
    event.stopPropagation();
    event.preventDefault();

    // ✅ 2. MAP DATA: Converting Product to CartItem structure
    const cartItem: CartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1,
    };

    // ✅ 3. SERVICE CALL: Let the service handle Login checks & Redirects
    // If user is logged out, the service handles this.router.navigate(['/login'])
    this.cartService.addToCart(cartItem);

    // ❌ REMOVED: this.router.navigate(['/cart']);
    // (Removing this prevents the "Double Navigation" bug)
  }

  onImageError(event: any) {
    event.target.src = 'https://via.placeholder.com/300x200?text=Image+Not+Found';
  }
}
