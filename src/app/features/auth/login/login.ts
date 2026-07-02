import { Component, inject, signal, PLATFORM_ID } from '@angular/core'; // ✅ Added PLATFORM_ID
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule, isPlatformBrowser } from '@angular/common'; // ✅ Added isPlatformBrowser

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})

// ... existing imports
export class Login {
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  email = '';
  password = '';
  isLoading = signal(false);

  onLogin(event: Event) {
    event.preventDefault();

    if (this.email && this.password) {
      this.isLoading.set(true);

      setTimeout(() => {
        if (isPlatformBrowser(this.platformId)) {
          // ✅ Logic: Try to find the name they registered with.
          // If not found, use the email prefix.
          let nameToDisplay = localStorage.getItem('username');

          if (!nameToDisplay) {
            nameToDisplay = this.email.split('@')[0];
            localStorage.setItem('username', nameToDisplay);
          }
        }

        this.isLoading.set(false);
        this.router.navigate(['/home']);
      }, 1500);
    }
  }
}
