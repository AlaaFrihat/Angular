import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { finalize } from 'rxjs';
import { Product } from '../models/product.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css',
})
export class Categories implements OnInit {
  private storeService = inject(StoreService);
  private cdr = inject(ChangeDetectorRef);

  categories: string[] = [];
  selectedCategory = '';
  filteredProducts: Product[] = [];
  isLoading = true;

  ngOnInit(): void {
    this.storeService
      .getCategories()
      .pipe(
        finalize(() => {
          this.isLoading = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe({
        next: (cats) => {
          this.categories = cats ?? [];
          if (this.categories.length > 0) {
            this.selectCategory(this.categories[0]);
          }
          this.cdr.detectChanges();
        },
        error: () => {
          this.categories = [];
          this.cdr.detectChanges();
        },
      });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.storeService.getProductsByCategory(category).subscribe({
      next: (res) => {
        this.filteredProducts = res.products ?? [];
        this.cdr.detectChanges();
      },
      error: () => {
        this.filteredProducts = [];
        this.cdr.detectChanges();
      },
    });
  }

  addToCart(product: Product): void {
    this.storeService.addToCart(product, 1);
  }
}