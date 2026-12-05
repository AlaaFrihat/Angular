import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  private productService = inject(ProductService);

  products: Product[] = [];
  totalProducts: number = 0;
  availableProducts: number = 0;
  discountedProducts: number = 0;

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe((data) => {
      this.products = data;
      this.totalProducts = data.length;
      this.availableProducts = data.filter((p) => p.isAvailable).length;
      this.discountedProducts = data.filter((p) => p.discount > 0).length;
    });
  }
}