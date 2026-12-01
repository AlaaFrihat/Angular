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
  featuredProducts: Product[] = [];
  totalProducts: number = 0;
  availableProducts: number = 0;

  ngOnInit(): void {
    this.featuredProducts = this.productService.getProducts().slice(0, 3);

    this.productService.getProductCount().subscribe((counts) => {
      this.totalProducts = counts.total;
      this.availableProducts = counts.available;
    });
  }
}