import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-categories',
  standalone: false,
  templateUrl: './categories.html',
  styleUrl: './categories.css'
})
export class Categories implements OnInit {
  private productService = inject(ProductService);

  allProducts: Product[] = [];
  categories: string[] = [];
  selectedCategory: string = '';
  filteredProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe((products) => {
      this.allProducts = products;
      this.categories = Array.from(new Set(products.map((p) => p.category)));

      if (this.categories.length > 0) {
        this.selectCategory(this.categories[0]);
      }
    });
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
    this.filteredProducts = this.allProducts.filter((p) => p.category === category);
  }

  getCategoryCount(category: string): number {
    return this.allProducts.filter((p) => p.category === category).length;
  }
}