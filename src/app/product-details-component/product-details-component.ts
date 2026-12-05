import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-product-details-component',
  standalone: false,
  templateUrl: './product-details-component.html',
  styleUrl: './product-details-component.css'
})
export class ProductDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private productService = inject(ProductService);

  product: Product | undefined;
  finalPrice: number = 0;

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    const productId = Number(idParam);

    this.product = this.productService.getProductById(productId);

    if (this.product) {
      const discountAmount = (this.product.price * (this.product.discount || 0)) / 100;
      this.finalPrice = this.product.price - discountAmount;
    }
  }
}