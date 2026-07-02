import { Component, inject, signal, PLATFORM_ID } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { LucideAngularModule, User, Mail, Lock, Eye, EyeOff } from 'lucide-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LucideAngularModule],
  templateUrl: './register.html',
  styleUrl: './register.css',
})
export class Register {
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private platformId = inject(PLATFORM_ID);

  isLoading = signal(false);
  showPassword = signal(false);

  readonly userIcon = User;
  readonly mailIcon = Mail;
  readonly lockIcon = Lock;
  readonly eyeIcon = Eye;
  readonly eyeOffIcon = EyeOff;

  registerForm = this.fb.group({
    username: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  onSubmit() {
    if (this.registerForm.valid) {
      this.isLoading.set(true);

      setTimeout(() => {
        const fullName = this.registerForm.get('username')?.value;

        if (isPlatformBrowser(this.platformId)) {
          if (fullName) {
            localStorage.setItem('username', fullName);
          }

          // ✅ 1. Show the success message
          alert(`Registration Successful! Welcome, ${fullName}. Please login to continue.`);
        }

        this.isLoading.set(false);

        // ✅ 2. Redirect to Login form instead of Home
        this.router.navigate(['/login']);
      }, 1500);
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  togglePassword() {
    this.showPassword.update((v) => !v);
  }
}
