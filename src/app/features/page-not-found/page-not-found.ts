import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common'; // ✅ Added for safety
import { LucideAngularModule, Home, ArrowLeft } from 'lucide-angular';

@Component({
  selector: 'app-page-not-found',
  standalone: true,
  // ✅ Included CommonModule in imports
  imports: [CommonModule, RouterLink, LucideAngularModule],
  templateUrl: './page-not-found.html',
  styleUrl: './page-not-found.css',
})
export class PageNotFoundComponent {
  private router = inject(Router);

  readonly homeIcon = Home;
  readonly arrowIcon = ArrowLeft;

  goHome() {
    this.router.navigate(['/home']);
  }
}
