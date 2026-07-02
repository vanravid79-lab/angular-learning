import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink, Router } from '@angular/router';
import { LucideAngularModule, Star, ShoppingCart } from 'lucide-angular';
import { CartItem, CartService } from '../../cardService/cardServices';
import { SearchService } from '../../cardService/searchService';

export interface LocalProduct {
  id: number;
  name: string;
  category: string;
  subCategory: string;
  price: number;
  rating: number;
  stock: number;
  image: string;
  description: string;
  sizes: string[];
  selectedSize?: string;
}

@Component({
  selector: 'app-my-products',
  standalone: true,
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './my-products.html',
  styleUrl: './my-products.css',
})
export class MyProducts implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private cartService = inject(CartService);

  public searchService = inject(SearchService); // ✅ Public for template access

  readonly starIcon = Star;
  readonly cartIcon = ShoppingCart;

  private mySport: LocalProduct[] = [
    {
      id: 1,
      name: 'Professional Leather Football',
      category: 'Sports',
      subCategory: 'Soccer',
      price: 29.99,
      rating: 4.8,
      stock: 15,
      image: 'https://images.pexels.com/photos/7154759/pexels-photo-7154759.jpeg',
      description: 'Match-grade leather football.',
      sizes: ['Size 4', 'Size 5'],
    },
    {
      id: 2,
      name: 'Carbon Fiber Tennis Racket',
      category: 'Sports',
      subCategory: 'Tennis',
      price: 125.0,
      rating: 4.7,
      stock: 8,
      image: 'https://cdn.img.yiiall.com/20241028/1302cae8727e1552ab08bc2fdc906a02.jpg',
      description: 'Lightweight racket.',
      sizes: ['Grip 2', 'Grip 3'],
    },
    {
      id: 3,
      name: 'Yoga Mat Non-Slip',
      category: 'Sports',
      subCategory: 'Fitness',
      price: 24.5,
      rating: 4.5,
      stock: 25,
      image: 'https://eserfitness.com/wp-content/uploads/2021/09/Yoga-Mat-600x600.jpg',
      description: '6mm cushioning.',
      sizes: ['Standard'],
    },
    {
      id: 4,
      name: 'Adjustable Dumbbell Set',
      category: 'Sports',
      subCategory: 'Gym',
      price: 89.99,
      rating: 4.9,
      stock: 10,
      image: 'https://toronto.leapsports.ca/cdn/shop/products/Dumbbell_Rack1.jpg',
      description: 'Space-saving weights.',
      sizes: ['20kg', '40kg'],
    },
    {
      id: 5,
      name: 'Basketball Indoor/Outdoor',
      category: 'Sports',
      subCategory: 'Basketball',
      price: 35.0,
      rating: 4.6,
      stock: 12,
      image: 'assets/images/sports/basketball.jpg',
      description: 'Official size 7.',
      sizes: ['Size 7'],
    },
    {
      id: 6,
      name: 'Cycling Helmet Aero',
      category: 'Sports',
      subCategory: 'Cycling',
      price: 55.0,
      rating: 4.4,
      stock: 20,
      image: 'https://tse3.mm.bing.net/th/id/OIP.lVyIZac7XroXbcxMhn2EawHaFj',
      description: 'Impact-resistant.',
      sizes: ['M', 'L'],
    },
    {
      id: 7,
      name: 'Swimming Goggles Anti-Fog',
      category: 'Sports',
      subCategory: 'Swimming',
      price: 18.0,
      rating: 4.3,
      stock: 30,
      image: 'https://i5.walmartimages.com/seo/Deago-Swimming-Goggles...',
      description: 'UV protection.',
      sizes: ['Adult'],
    },
    {
      id: 8,
      name: 'Running Shoes Pro-Lite',
      category: 'Sports',
      subCategory: 'Running',
      price: 75.0,
      rating: 4.7,
      stock: 14,
      image: 'https://tse3.mm.bing.net/th/id/OIP.IBoqWD2K6yhCNRHanaP39QHaHa',
      description: 'Responsive foam.',
      sizes: ['40', '41', '42', '43'],
    },
    {
      id: 9,
      name: 'Boxing Gloves 12oz',
      category: 'Sports',
      subCategory: 'Martial Arts',
      price: 42.0,
      rating: 4.8,
      stock: 6,
      image: 'https://i5.walmartimages.com/asr/e9fed712-a670-415e-8361-aa4d65e24e2b...',
      description: 'Triple-density foam.',
      sizes: ['10oz', '12oz'],
    },
    {
      id: 10,
      name: 'Badminton Shuttlecocks (12pk)',
      category: 'Sports',
      subCategory: 'Badminton',
      price: 15.99,
      rating: 4.5,
      stock: 40,
      image: 'https://image.made-in-china.com/2f0j00icuhletqhdzI/...',
      description: 'Goose feather.',
      sizes: ['Standard'],
    },
  ];

  private myFashions: LocalProduct[] = [
    {
      id: 11,
      name: 'Classic Denim Jacket',
      category: 'Fashion',
      subCategory: 'Outerwear',
      price: 59.99,
      rating: 4.7,
      stock: 12,
      image: 'https://zandokh.com/image/catalog/products/2025-12/21225091550/1.jpg',
      description: 'Timeless jacket.',
      sizes: ['S', 'M', 'L', 'XL'],
    },
    {
      id: 12,
      name: 'Floral Summer Dress',
      category: 'Fashion',
      subCategory: 'Dresses',
      price: 45.0,
      rating: 4.6,
      stock: 20,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-03/12226022718/PTAK2485-cr-450x672.jpg',
      description: 'Breathable cotton.',
      sizes: ['XS', 'S', 'M'],
    },
    {
      id: 13,
      name: 'Slim-Fit Chino Pants',
      category: 'Fashion',
      subCategory: 'Pants',
      price: 39.5,
      rating: 4.5,
      stock: 15,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-02/5142508039/PTAK0266-cr-450x672.jpg',
      description: 'Stretch-cotton.',
      sizes: ['30', '32', '34'],
    },
    {
      id: 14,
      name: 'Leather Chelsea Boots',
      category: 'Fashion',
      subCategory: 'Shoes',
      price: 110.0,
      rating: 4.9,
      stock: 8,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-02/4122512496/10S26SAN005%20-%20DGREY%20(2)-cr-450x672.jpg',
      description: 'Genuine leather.',
      sizes: ['41', '42', '43'],
    },
    {
      id: 15,
      name: 'Graphic Streetwear Hoodie',
      category: 'Fashion',
      subCategory: 'Tops',
      price: 55.0,
      rating: 4.8,
      stock: 10,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-03/10112602026/6-cr-450x672.jpg',
      description: 'Heavy cotton.',
      sizes: ['M', 'L', 'XL'],
    },
    {
      id: 16,
      name: 'Minimalist Wristwatch',
      category: 'Fashion',
      subCategory: 'Accessories',
      price: 85.0,
      rating: 4.7,
      stock: 5,
      image: 'assets/images/fashion/watch.jpg',
      description: 'Matte black.',
      sizes: ['Adjustable'],
    },
    {
      id: 17,
      name: 'High-Waist Biker Shorts',
      category: 'Fashion',
      subCategory: 'Activewear',
      price: 22.0,
      rating: 4.4,
      stock: 25,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-03/2112511794/PTAK4693-cr-450x672.jpg',
      description: 'Compression-fit.',
      sizes: ['S', 'M'],
    },
    {
      id: 18,
      name: 'Wool Blend Overcoat',
      category: 'Fashion',
      subCategory: 'Outerwear',
      price: 145.0,
      rating: 4.9,
      stock: 6,
      image:
        'https://zandokh.com/image/cache/catalog/products/2026-03/11225111587/DSC01424-cr-450x672.jpg',
      description: 'Charcoal grey.',
      sizes: ['M', 'L'],
    },
    {
      id: 19,
      name: 'Aviator Sunglasses',
      category: 'Fashion',
      subCategory: 'Accessories',
      price: 28.0,
      rating: 4.3,
      stock: 30,
      image:
        'https://zandokh.com/image/cache/catalog/products/2025-12/2522509917/ZD__6194-cr-450x672.jpg',
      description: 'Polarized lenses.',
      sizes: ['One Size'],
    },
    {
      id: 20,
      name: 'Canvas Tote Bag',
      category: 'Fashion',
      subCategory: 'Bags',
      price: 15.0,
      rating: 4.5,
      stock: 50,
      image:
        'https://zandokh.com/image/cache/catalog/products/2025-11/2522506893/ZD__9448-cr-450x672.jpg',
      description: 'Eco-friendly.',
      sizes: ['Standard'],
    },
  ];

  private myFoods: LocalProduct[] = [
    {
      id: 21,
      name: 'Organic Arabica Coffee',
      category: 'Food',
      subCategory: 'Beverages',
      price: 14.99,
      rating: 4.9,
      stock: 45,
      image: '../src/assets/c1.jpg',
      description: 'Whole bean dark roast.',
      sizes: ['250g', '500g'],
    },
    {
      id: 22,
      name: 'Himalayan Pink Salt',
      category: 'Food',
      subCategory: 'Pantry',
      price: 6.5,
      rating: 4.8,
      stock: 100,
      image: 'assets/images/food/salt.jpg',
      description: 'Mineral-rich.',
      sizes: ['500g'],
    },
    {
      id: 23,
      name: 'Extra Virgin Olive Oil',
      category: 'Food',
      subCategory: 'Pantry',
      price: 18.0,
      rating: 4.7,
      stock: 30,
      image: 'assets/images/food/olive-oil.jpg',
      description: 'Cold-pressed.',
      sizes: ['500ml'],
    },
    {
      id: 24,
      name: 'Artisan Sourdough Bread',
      category: 'Food',
      subCategory: 'Bakery',
      price: 5.99,
      rating: 4.6,
      stock: 12,
      image: 'assets/images/food/sourdough.jpg',
      description: 'Crispy crust.',
      sizes: ['800g'],
    },
    {
      id: 25,
      name: 'Honey Roasted Almonds',
      category: 'Food',
      subCategory: 'Snacks',
      price: 8.5,
      rating: 4.5,
      stock: 60,
      image: 'assets/images/food/almonds.jpg',
      description: 'Wild blossom honey.',
      sizes: ['150g'],
    },
    {
      id: 26,
      name: 'Matcha Green Tea Powder',
      category: 'Food',
      subCategory: 'Beverages',
      price: 22.0,
      rating: 4.8,
      stock: 25,
      image: 'assets/images/food/matcha.jpg',
      description: 'Ceremonial grade.',
      sizes: ['30g'],
    },
    {
      id: 27,
      name: 'Organic Quinoa (1kg)',
      category: 'Food',
      subCategory: 'Pantry',
      price: 12.0,
      rating: 4.4,
      stock: 40,
      image: 'assets/images/food/quinoa.jpg',
      description: 'Gluten-free.',
      sizes: ['1kg'],
    },
    {
      id: 28,
      name: 'Dark Chocolate 70%',
      category: 'Food',
      subCategory: 'Snacks',
      price: 4.25,
      rating: 4.9,
      stock: 80,
      image: 'assets/images/food/chocolate.jpg',
      description: ' sustainably sourced.',
      sizes: ['100g'],
    },
    {
      id: 29,
      name: 'Truffle Infused Hot Sauce',
      category: 'Food',
      subCategory: 'Condiments',
      price: 15.0,
      rating: 4.6,
      stock: 18,
      image: 'assets/images/food/hot-sauce.jpg',
      description: 'Black winter truffles.',
      sizes: ['150ml'],
    },
    {
      id: 30,
      name: 'Dried Mango Slices',
      category: 'Food',
      subCategory: 'Snacks',
      price: 7.99,
      rating: 4.7,
      stock: 55,
      image: 'assets/images/food/dried-mango.jpg',
      description: 'Sun-dried.',
      sizes: ['200g'],
    },
  ];

  // --- SIGNALS ---
  private allProducts = signal<LocalProduct[]>([]);
  private activeFilter = signal<string>('all');

  // --- COMPUTED ---
  // Automatically reacts to changes in SearchService.query OR activeFilter
  filteredProducts = computed(() => {
    const query = this.searchService.query().toLowerCase().trim();
    const category = this.activeFilter().toLowerCase();

    return this.allProducts().filter((product) => {
      const matchesCategory = category === 'all' || product.category.toLowerCase() === category;
      const matchesSearch =
        product.name.toLowerCase().includes(query) ||
        product.subCategory.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  });

  ngOnInit() {
    // Merge all lists into one signal
    this.allProducts.set([...this.mySport, ...this.myFashions, ...this.myFoods]);

    // Update active category based on URL
    this.route.params.subscribe((params) => {
      this.activeFilter.set(params['category'] ?? 'all');
    });
  }

  selectSize(product: LocalProduct, size: string, event: Event) {
    event.stopPropagation();
    product.selectedSize = size;
  }

  addToCart(product: LocalProduct, event: Event) {
    event.stopPropagation();

    if (product.sizes?.length > 0 && !product.selectedSize) {
      alert('Please select a size first!');
      return;
    }

    const cartItem: CartItem = {
      id: product.id,
      title: product.name,
      price: product.price,
      thumbnail: product.image,
      quantity: 1,
      size: product.selectedSize,
    };

    this.cartService.addToCart(cartItem);
    this.router.navigate(['/cart']);
  }
}
