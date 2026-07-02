import { Component, inject, OnInit, signal } from '@angular/core'; // Added signal
import { CommonModule } from '@angular/common';
import { ProductService } from './products';
import { Product } from '../../models/productModel';
import { finalize } from 'rxjs/operators';
import { Router } from '@angular/router'; // Use Router instead of alert for a 'Pro' feel

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="container">
      <header class="header">
        <h1>Premium Collection</h1>
        <p>Discover our latest arrivals</p>
      </header>

      @if (isLoading()) {
        <div class="loader-container">
          <div class="spinner"></div>
          <p>Loading products...</p>
        </div>
      } @else {
        <div class="product-grid">
          @for (product of products(); track product.id) {
            <div class="product-card" (click)="handleProductClick(product)">
              <div class="image-wrapper">
                <img [src]="product.thumbnail" [alt]="product.title" />
                <span class="category-tag">{{ product.category }}</span>
              </div>

              <div class="content">
                <h3>{{ product.title }}</h3>
                <div class="footer-row">
                  <span class="price">\${{ product.price }}</span>
                  <button class="buy-btn">View</button>
                </div>
              </div>
            </div>
          } @empty {
            <p class="error">No products found.</p>
          }
        </div>
      }
    </div>
  `,
  styles: [
    `
      .container {
        max-width: 1200px;
        margin: 0 auto;
        padding: 40px 20px;
        font-family: sans-serif;
      }
      .header {
        text-align: center;
        margin-bottom: 40px;
      }
      .product-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
        gap: 30px;
      }
      .product-card {
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
        transition: all 0.3s ease;
        cursor: pointer;
        border: 1px solid #eee;
      }
      .product-card:hover {
        transform: translateY(-8px);
        box-shadow: 0 12px 25px rgba(0, 0, 0, 0.1);
      }
      .image-wrapper {
        position: relative;
        height: 200px;
        background: #f9f9f9;
      }
      .image-wrapper img {
        width: 100%;
        height: 100%;
        object-fit: contain;
      }
      .category-tag {
        position: absolute;
        top: 10px;
        left: 10px;
        background: rgba(255, 255, 255, 0.9);
        padding: 4px 10px;
        font-size: 11px;
        border-radius: 20px;
        text-transform: uppercase;
      }
      .content {
        padding: 20px;
      }
      .content h3 {
        margin: 0 0 15px;
        font-size: 18px;
        color: #333;
      }
      .footer-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
      }
      .price {
        font-size: 20px;
        font-weight: bold;
        color: #2c3e50;
      }
      .buy-btn {
        background: #3498db;
        color: white;
        border: none;
        padding: 8px 16px;
        border-radius: 6px;
        cursor: pointer;
      }
      .loader-container {
        text-align: center;
        margin-top: 100px;
      }
      .spinner {
        width: 40px;
        height: 40px;
        border: 4px solid #f3f3f3;
        border-top: 4px solid #3498db;
        border-radius: 50%;
        animation: spin 1s linear infinite;
        margin: 0 auto 15px;
      }
      @keyframes spin {
        0% {
          transform: rotate(0deg);
        }
        100% {
          transform: rotate(360deg);
        }
      }
    `,
  ],
})
export class ProductListComponent implements OnInit {
  private productService = inject(ProductService);
  private router = inject(Router);

  // 3. Initialize as Signals
  products = signal<Product[]>([]);
  isLoading = signal<boolean>(true);

  ngOnInit() {
    this.productService.getProducts().subscribe({
      next: (data: Product[]) => {
        this.products.set(data); // Using .set() because we are Zoneless!
        this.isLoading.set(false);
      },
      error: (err: any) => {
        console.error('Fetch error:', err);
        this.isLoading.set(false);
      },
    });
  }

  handleProductClick(product: Product) {
    // Navigate to the detail page we created
    this.router.navigate(['/product', product.id]);
  }
}
