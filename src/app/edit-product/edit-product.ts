import { Component, DestroyRef, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import {
  Product,
  UpdateProductRequest,
  UpdatedProductResponse,
} from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  templateUrl: './edit-product.html',
  styleUrl: './edit-product.css',
})
export class EditProduct implements OnInit {
  private route = inject(ActivatedRoute);
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);
  private destroyRef = inject(DestroyRef);

  product: Product | null = null;
  updatedProduct: UpdatedProductResponse | null = null;

  formData: UpdateProductRequest = {
    title: '',
    description: '',
    price: 0,
    brand: '',
    category: '',
    stock: 0,
    discountPercentage: 0,
    thumbnail: '',
  };

  isLoading = true;
  errorMessage = '';

  isSubmitting = false;
  submitError = '';
  successMessage = '';

  ngOnInit(): void {
    this.route.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((params) => {
        const id = Number(params.get('id'));
        if (!id || Number.isNaN(id) || id <= 0) {
          this.product = null;
          this.errorMessage = 'Invalid product ID.';
          this.isLoading = false;
          this.cdr.detectChanges();
          return;
        }

        this.loadProduct(id);
      });
  }

  private loadProduct(id: number): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.submitError = '';
    this.successMessage = '';
    this.updatedProduct = null;

    this.storeService
      .getProductById(id)
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          this.product = data;
          this.populateForm(data);
          this.cdr.detectChanges();
        },
        error: () => {
          this.product = null;
          this.errorMessage = 'Failed to load product details from the API.';
          this.cdr.detectChanges();
        },
      });
  }

  private populateForm(product: Product): void {
    this.formData = {
      title: product.title ?? '',
      description: product.description ?? '',
      price: product.price ?? 0,
      brand: product.brand ?? '',
      category: product.category ?? '',
      stock: product.stock ?? 0,
      discountPercentage: product.discountPercentage ?? 0,
      thumbnail: product.thumbnail ?? '',
    };
  }

  submitUpdate(): void {
    if (!this.product || this.isSubmitting) {
      return;
    }

    this.submitError = '';
    this.successMessage = '';

    const title = (this.formData.title ?? '').trim();
    const description = (this.formData.description ?? '').trim();
    const brand = (this.formData.brand ?? '').trim();
    const category = (this.formData.category ?? '').trim();
    const thumbnail = (this.formData.thumbnail ?? '').trim();

    const rawPrice = this.formData.price as unknown;
    const rawStock = this.formData.stock as unknown;
    const rawDiscount = this.formData.discountPercentage as unknown;

    const price = Number(rawPrice);
    const stock = Number(rawStock);
    const discountPercentage = Number(rawDiscount);

    if (
      !title ||
      !description ||
      !category ||
      !thumbnail ||
      rawPrice === null ||
      rawPrice === '' ||
      rawStock === null ||
      rawStock === '' ||
      rawDiscount === null ||
      rawDiscount === '' ||
      !Number.isFinite(price) ||
      price < 0 ||
      !Number.isFinite(stock) ||
      stock < 0 ||
      !Number.isFinite(discountPercentage) ||
      discountPercentage < 0 ||
      discountPercentage > 100
    ) {
      this.submitError =
        'Please fill in all required fields with valid values (price/stock ≥ 0, discount 0–100%).';
      this.cdr.detectChanges();
      return;
    }

    const payload: UpdateProductRequest = {
      title,
      description,
      price,
      brand,
      category,
      stock,
      discountPercentage,
      thumbnail,
    };

    const targetId = this.product.id;
    this.isSubmitting = true;
    this.cdr.detectChanges();

    this.storeService
      .updateProduct(targetId, payload)
      .pipe(
        finalize(() => {
          this.isSubmitting = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          const refreshed: UpdatedProductResponse = {
            ...this.product!,
            ...payload,
            ...res,
            id: res?.id ?? targetId,
          };

          this.product = refreshed;
          this.updatedProduct = refreshed;
          this.populateForm(refreshed);
          this.successMessage = `Product "${refreshed.title}" (ID: #${refreshed.id}) updated successfully!`;
          this.cdr.detectChanges();
        },
        error: () => {
          this.submitError = 'Failed to update product via the API. Please try again.';
          this.cdr.detectChanges();
        },
      });
  }
}
