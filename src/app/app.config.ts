import { ApplicationConfig, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimations } from '@angular/platform-browser/animations'; // 1. Import this
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    // This replaces Zone.js and enables high-performance Signals
    provideZonelessChangeDetection(),
    provideRouter(routes),
    provideHttpClient(),
   
  ],
};
