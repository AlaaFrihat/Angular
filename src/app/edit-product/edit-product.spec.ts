import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, RouterModule, convertToParamMap } from '@angular/router';
import { of } from 'rxjs';
import { EditProduct } from './edit-product';
import { Product } from '../models/product.model';

describe('EditProduct', () => {
  let component: EditProduct;
  let fixture: ComponentFixture<EditProduct>;
  let httpMock: HttpTestingController;

  const existingProduct: Product = {
    id: 78,
    title: 'Apple MacBook Pro 14 Inch Space Grey',
    description: 'Original laptop description',
    price: 1999.99,
    discountPercentage: 10,
    rating: 4.8,
    stock: 15,
    brand: 'Apple',
    category: 'laptops',
    thumbnail: 'https://cdn.dummyjson.com/product-images/laptops/1/thumbnail.jpg',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormsModule, RouterModule.forRoot([])],
      declarations: [EditProduct],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: ActivatedRoute,
          useValue: {
            paramMap: of(convertToParamMap({ id: '78' })),
          },
        },
      ],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(EditProduct);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const getReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(getReq.request.method).toBe('GET');
    getReq.flush(existingProduct);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should fetch existing product details by ID and populate all update form fields', () => {
    const el = fixture.nativeElement as HTMLElement;
    expect((el.querySelector('#title') as HTMLInputElement).type).toBe('text');
    expect(el.querySelector('#description')?.tagName.toLowerCase()).toBe('textarea');
    expect((el.querySelector('#price') as HTMLInputElement).type).toBe('number');
    expect((el.querySelector('#brand') as HTMLInputElement).type).toBe('text');
    expect((el.querySelector('#category') as HTMLInputElement).type).toBe('text');
    expect((el.querySelector('#stock') as HTMLInputElement).type).toBe('number');
    expect((el.querySelector('#discountPercentage') as HTMLInputElement).type).toBe('number');
    expect((el.querySelector('#thumbnail') as HTMLInputElement).type).toBe('text');

    expect(component.formData.title).toBe(existingProduct.title);
    expect(component.formData.description).toBe(existingProduct.description);
    expect(component.formData.price).toBe(existingProduct.price);
    expect(component.formData.brand).toBe('Apple');
    expect(component.formData.category).toBe('laptops');
    expect(component.formData.stock).toBe(15);
    expect(component.formData.discountPercentage).toBe(10);
    expect(component.formData.thumbnail).toBe(existingProduct.thumbnail);
  });

  it('should send PUT request with updated fields, show success message, and refresh product info', () => {
    component.formData = {
      title: 'Apple MacBook Pro 16 Inch M4',
      description: 'Updated laptop description',
      price: 2499.99,
      brand: 'Apple',
      category: 'laptops',
      stock: 22,
      discountPercentage: 12,
      thumbnail: 'https://cdn.dummyjson.com/product-images/laptops/1/updated.jpg',
    };

    component.submitUpdate();

    const putReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(putReq.request.method).toBe('PUT');
    expect(putReq.request.body).toEqual(component.formData);

    putReq.flush({
      ...existingProduct,
      ...component.formData,
    });
    fixture.detectChanges();

    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.success-banner')?.textContent).toContain('updated successfully');
    expect(el.querySelector('.updated-card')?.textContent).toContain('Apple Macbook Pro 16 Inch M4');
    expect(el.querySelector('.updated-card')?.textContent).toContain('$2,499.99');
    expect(component.product?.price).toBe(2499.99);
    expect(component.product?.stock).toBe(22);
  });

  it('should validate required fields before sending PUT request', () => {
    component.formData.title = '   ';
    component.submitUpdate();
    fixture.detectChanges();

    expect(component.submitError).toContain('Please fill in all required fields');
    httpMock.expectNone('https://dummyjson.com/products/78');
  });
});
