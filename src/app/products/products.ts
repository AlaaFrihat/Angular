import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  products: Product[] = [];
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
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
          this.errorMessage = 'Failed to load electronics products from API.';
          this.cdr.detectChanges();
        },
      });
  }

  addToCart(product: Product): void {
    this.storeService.addToCart(product, 1);
  }
}