import { Routes } from '@angular/router';
import { HomeComponent } from './features/home/home';
import { ProductDetailComponent } from './features/product-details/product-details';
import { MyProducts } from './features/my-products/my-products';
import { CartComponent } from './cart/cart';
import { Login } from './features/auth/login/login';
import { Register } from './features/auth/register/register';
import { About } from './features/about/about';
import { Contact } from './features/contact/contact';
import { PageNotFoundComponent } from './features/page-not-found/page-not-found';

export const routes: Routes = [
  { path: 'home', component: HomeComponent },

  { path: 'product/:id', component: ProductDetailComponent },
  { path: 'products/:category', component: MyProducts },

  { path: 'cart', component: CartComponent },

  { path: 'login', component: Login },
  { path: 'register', component: Register },

  { path: 'about', component: About },
  { path: 'contact', component: Contact },

  { path: 'products', component: MyProducts },
  { path: '', redirectTo: 'home', pathMatch: 'full' },

  { path: '**', component: PageNotFoundComponent },
];
