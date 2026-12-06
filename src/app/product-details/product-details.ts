import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-product-details',
  standalone: false,
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails implements OnInit {
  private route = inject(ActivatedRoute);
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  product: Product | null = null;
  selectedImage = '';
  quantity = 1;
  isLoading = true;
  errorMessage = '';

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const id = Number(idParam);

    if (!id) {
      this.errorMessage = 'Invalid product ID.';
      this.isLoading = false;
      this.cdr.detectChanges();
      return;
    }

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
          this.selectedImage = data.thumbnail || (data.images?.[0] ?? '');
          this.cdr.detectChanges();
        },
        error: () => {
          this.errorMessage = 'Failed to load product details.';
          this.cdr.detectChanges();
        },
      });
  }

  changeImage(img: string): void {
    this.selectedImage = img;
  }

  getDiscountedPrice(product: Product): number {
    return this.storeService.getDiscountedPrice(product);
  }

  addToCart(): void {
    if (this.product) {
      this.storeService.addToCart(this.product, this.quantity);
    }
  }
}