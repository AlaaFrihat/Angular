import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class Products implements OnInit {
  private productService = inject(ProductService);
  products: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }

  deleteProduct(id: number): void {
    this.productService.deleteProduct(id);
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
    });
  }
}