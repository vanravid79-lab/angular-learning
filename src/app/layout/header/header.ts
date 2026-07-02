import { Component, inject, OnInit, PLATFORM_ID, signal } from '@angular/core'; // Added signal here
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { RouterLink, RouterLinkActive, Router, NavigationEnd } from '@angular/router';
import { LucideAngularModule, Search, X, User } from 'lucide-angular';
import { CartService } from '../../cardService/cardServices';
import { SearchService } from '../../cardService/searchService';
import { filter } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, LucideAngularModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit {
  private platformId = inject(PLATFORM_ID);
  private router = inject(Router);

  public cartService = inject(CartService);
  public searchService = inject(SearchService);

  userName = signal<string | null>(null);

  readonly xIcon = X;
  readonly searchIcon = Search;
  readonly userIcon = User;

  constructor() {
    // ✅ This "listens" for when the user navigates (e.g., moves from Login to Home)
    // and refreshes the username signal automatically.
    this.router.events.pipe(filter((event) => event instanceof NavigationEnd)).subscribe(() => {
      this.checkUserStatus();
    });
  }

  ngOnInit() {
    this.checkUserStatus();
  }

  // ✅ Extracted logic to a reusable method
  private checkUserStatus() {
    if (isPlatformBrowser(this.platformId)) {
      const storedName = localStorage.getItem('username');
      this.userName.set(storedName);
    }
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchService.updateQuery(value);
  }

  // ✅ Updated Logout: Clears User AND Cart
  logout() {
    if (isPlatformBrowser(this.platformId)) {
      // 1. Remove user session
      localStorage.removeItem('username');
      localStorage.removeItem('token'); // Clear token if you have one

      // 2. Refresh the UI signal
      this.userName.set(null);

      // 3. Clear the Cart items
      // This will trigger the effect in CartService to wipe localStorage.setItem('cart')
      this.cartService.clear();

      // 4. Redirect to login
      this.router.navigate(['/login']);
    }
  }
}
