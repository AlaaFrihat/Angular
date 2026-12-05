import { Component, OnInit, inject } from '@angular/core';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  templateUrl: './special-offers.html',
  styleUrl: './special-offers.css'
})
export class SpecialOffers implements OnInit {
  private productService = inject(ProductService);
  discountedProducts: Product[] = [];

  ngOnInit(): void {
    this.productService.getProductsObservable().subscribe((products) => {
      this.discountedProducts = products.filter((p) => p.discount > 0);
    });
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount) / 100;
  }
}