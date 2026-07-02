import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router'; // ✅ Added Router
import { ProductService } from '../products/products';
import { Product } from '../../models/productModel';
import { LucideAngularModule, Star, ArrowLeft, ShoppingCart } from 'lucide-angular';
import { CartItem, CartService } from '../../cardService/cardServices';

@Component({
  selector: 'app-product-details',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);
  private router = inject(Router); // ✅ Now valid — Router is imported above

  readonly starIcon = Star;
  readonly backIcon = ArrowLeft;
  readonly cartIcon = ShoppingCart;

  product = signal<Product | undefined>(undefined);
  isLoading = signal<boolean>(true);

  discountedPrice = computed(() => {
    const p = this.product();
    if (!p) return 0;
    if (p.discountPercentage && p.discountPercentage > 0) {
      return p.price * (1 - p.discountPercentage / 100);
    }
    return p.price;
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if (id) {
      this.productService.getProById(id).subscribe({
        next: (data: Product) => {
          this.product.set(data);
          this.isLoading.set(false);
        },
        error: (err: any) => {
          console.error('API Error:', err);
          this.isLoading.set(false);
        },
      });
    }
  }

  addToCart(product: Product, event: Event) {
    event.stopPropagation();
    event.preventDefault();

    const cartItem: CartItem = {
      id: product.id,
      title: product.title,
      price: product.price,
      thumbnail: product.thumbnail,
      quantity: 1,
    };

    this.cartService.addToCart(cartItem);
    this.router.navigate(['/cart']);
  }
}
