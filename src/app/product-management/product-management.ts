import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-product-management',
  standalone: false,
  templateUrl: './product-management.html',
  styleUrl: './product-management.css',
})
export class ProductManagement implements OnInit {
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  products: Product[] = [];
  isLoading = true;
  errorMessage = '';

  productToDelete: Product | null = null;
  isDeleting = false;
  deleteSuccessMessage = '';
  deleteErrorMessage = '';

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.storeService
      .getElectronicsProducts()
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (data) => {
          this.products = data ?? [];
          this.cdr.detectChanges();
        },
        error: () => {
          this.errorMessage = 'Failed to load products from the API.';
          this.cdr.detectChanges();
        },
      });
  }

  requestDelete(product: Product): void {
    this.productToDelete = product;
    this.deleteSuccessMessage = '';
    this.deleteErrorMessage = '';
    this.cdr.detectChanges();
  }

  cancelDelete(): void {
    if (this.isDeleting) {
      return;
    }
    this.productToDelete = null;
    this.cdr.detectChanges();
  }

  confirmDelete(): void {
    if (!this.productToDelete || this.isDeleting) {
      return;
    }

    const target = this.productToDelete;
    this.isDeleting = true;
    this.deleteErrorMessage = '';

    this.storeService
      .deleteProduct(target.id)
      .pipe(
        finalize(() => {
          this.isDeleting = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (res) => {
          const deletedId = res?.id ?? target.id;
          const deletedTitle = res?.title ?? target.title;
          this.products = this.products.filter((p) => p.id !== deletedId);
          this.productToDelete = null;
          this.deleteSuccessMessage = `Product "${deletedTitle}" (ID: #${deletedId}) deleted successfully.`;
          this.cdr.detectChanges();
        },
        error: () => {
          this.deleteErrorMessage = `Failed to delete product "${target.title}" (ID: #${target.id}). Please try again.`;
          this.productToDelete = null;
          this.cdr.detectChanges();
        },
      });
  }
}
