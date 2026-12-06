import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css',
})
export class SpecialOffers implements OnInit {
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  offers: Product[] = [];
  isLoading = true;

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
        next: (products) => {
          this.offers = (products ?? []).filter((p) => (p.discountPercentage ?? 0) > 0);
          this.cdr.detectChanges();
        },
        error: () => {
          this.offers = [];
          this.cdr.detectChanges();
        },
      });
  }

  getDiscountedPrice(product: Product): number {
    return this.storeService.getDiscountedPrice(product);
  }

  addToCart(product: Product): void {
    this.storeService.addToCart(product, 1);
  }
}