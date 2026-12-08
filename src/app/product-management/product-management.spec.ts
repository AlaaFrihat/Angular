import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { RouterModule } from '@angular/router';
import { ProductManagement } from './product-management';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

describe('ProductManagement', () => {
  let component: ProductManagement;
  let fixture: ComponentFixture<ProductManagement>;
  let httpMock: HttpTestingController;

  const mockProducts: Product[] = [
    {
      id: 78,
      title: 'Apple MacBook Pro 14 Inch Space Grey',
      description: 'High performance laptop',
      price: 1999.99,
      discountPercentage: 10,
      rating: 4.8,
      stock: 15,
      brand: 'Apple',
      category: 'laptops',
      thumbnail: 'https://cdn.dummyjson.com/product-images/laptops/1/thumbnail.jpg',
    },
    {
      id: 1,
      title: 'Essence Mascara',
      description: 'Non-electronics product',
      price: 9.99,
      discountPercentage: 5,
      rating: 4.2,
      stock: 50,
      brand: 'Essence',
      category: 'beauty',
      thumbnail: 'https://cdn.dummyjson.com/product-images/beauty/1/thumbnail.jpg',
    },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [ProductManagement],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);
    fixture = TestBed.createComponent(ProductManagement);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const req = httpMock.expectOne('https://dummyjson.com/products?limit=100');
    expect(req.request.method).toBe('GET');
    req.flush({
      products: mockProducts,
      total: mockProducts.length,
      skip: 0,
      limit: 100,
    });
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should display electronics products with required fields and action buttons', () => {
    const el = fixture.nativeElement as HTMLElement;
    const rows = el.querySelectorAll('tbody tr');
    expect(rows.length).toBe(1);

    const rowText = rows[0].textContent ?? '';
    expect(rowText).toContain('#78');
    expect(rowText).toContain('Apple Macbook Pro 14 Inch Space Grey');
    expect(rowText).toContain('Apple');
    expect(rowText).toContain('Laptops');
    expect(rowText).toContain('$1,999.99');
    expect(rowText).toContain('15');
    expect(rows[0].querySelector('.edit-btn')?.textContent?.trim()).toBe('Edit Product');
    expect(rows[0].querySelector('.delete-btn')?.textContent?.trim()).toBe('Delete Product');
  });

  it('should show confirmation before deleting and cancel without calling API', () => {
    const el = fixture.nativeElement as HTMLElement;
    const deleteBtn = el.querySelector('.delete-btn') as HTMLButtonElement;
    deleteBtn.click();
    fixture.detectChanges();

    const modal = el.querySelector('.confirm-modal');
    expect(modal?.textContent).toContain('Apple Macbook Pro 14 Inch Space Grey');

    const cancelBtn = el.querySelector('.cancel-btn') as HTMLButtonElement;
    cancelBtn.click();
    fixture.detectChanges();

    expect(el.querySelector('.confirm-modal')).toBeNull();
    httpMock.expectNone('https://dummyjson.com/products/78');
  });

  it('should send DELETE request on confirmation, show success message, and remove product', () => {
    const el = fixture.nativeElement as HTMLElement;
    (el.querySelector('.delete-btn') as HTMLButtonElement).click();
    fixture.detectChanges();

    (el.querySelector('.confirm-delete-btn') as HTMLButtonElement).click();

    const deleteReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(deleteReq.request.method).toBe('DELETE');
    deleteReq.flush({
      ...mockProducts[0],
      isDeleted: true,
      deletedOn: '2026-12-08T14:00:00.000Z',
    });
    fixture.detectChanges();

    expect(component.products.length).toBe(0);
    expect(el.querySelector('.success-banner')?.textContent).toContain('deleted successfully');
    expect(el.querySelectorAll('tbody tr').length).toBe(0);
  });

  it('should persist session updates and deletions across subsequent StoreService GET calls', () => {
    const storeService = TestBed.inject(StoreService);

    storeService
      .updateProduct(78, {
        title: 'MacBook Pro Updated',
        description: 'Updated description',
        price: 1850,
        brand: 'Apple',
        category: 'electronics',
        stock: 9,
        discountPercentage: 5,
        thumbnail: 'https://cdn.dummyjson.com/product-images/laptops/1/updated.jpg',
      })
      .subscribe();

    const putReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(putReq.request.method).toBe('PUT');
    putReq.flush({
      ...mockProducts[0],
      title: 'MacBook Pro Updated',
      description: 'Updated description',
      price: 1850,
      category: 'electronics',
      stock: 9,
      discountPercentage: 5,
      thumbnail: 'https://cdn.dummyjson.com/product-images/laptops/1/updated.jpg',
    });

    let fetchedById: Product | undefined;
    storeService.getProductById(78).subscribe((p) => (fetchedById = p));
    const getByIdReq = httpMock.expectOne('https://dummyjson.com/products/78');
    expect(getByIdReq.request.method).toBe('GET');
    getByIdReq.flush(mockProducts[0]);
    expect(fetchedById?.title).toBe('MacBook Pro Updated');
    expect(fetchedById?.price).toBe(1850);

    let refreshedList: Product[] = [];
    storeService.getElectronicsProducts().subscribe((list) => (refreshedList = list));
    const getAllReq = httpMock.expectOne('https://dummyjson.com/products?limit=100');
    getAllReq.flush({ products: mockProducts, total: 2, skip: 0, limit: 100 });
    expect(refreshedList.length).toBe(1);
    expect(refreshedList[0].title).toBe('MacBook Pro Updated');
    expect(refreshedList[0].category).toBe('electronics');
  });
});
