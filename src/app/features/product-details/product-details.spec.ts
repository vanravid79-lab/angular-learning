import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ProductDetailComponent } from './product-details'; // Fixed class name
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../products/products';
import { of } from 'rxjs';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideHttpClient } from '@angular/common/http';

describe('ProductDetailComponent', () => {
  let component: ProductDetailComponent;
  let fixture: ComponentFixture<ProductDetailComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductDetailComponent],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        // Mock ActivatedRoute so the test knows which 'id' to use
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: { paramMap: { get: () => '1' } },
          },
        },
        // Mock ProductService so it doesn't try to call the real API
        {
          provide: ProductService,
          useValue: {
            getProById: () =>
              of({ id: 1, title: 'Test Product', price: 100, discountPercentage: 10 }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductDetailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should calculate the correct discounted price', () => {
    // 100 - (100 * 0.10) = 90
    expect(component.discountedPrice()).toBe(90);
  });
});
