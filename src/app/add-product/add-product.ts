import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../service/product';

@Component({
  selector: 'app-add-product',
  standalone: false,
  templateUrl: './add-product.html',
  styleUrl: './add-product.css'
})
export class AddProduct {
  private productService = inject(ProductService);
  private router = inject(Router);

  name: string = '';
  description: string = '';
  price: number = 0;
  category: string = 'Electronics';
  image: string = '';
  isAvailable: boolean = true;
  discount: number = 0;

  onSubmit(): void {
    const newProduct: Product = {
      id: Date.now(),
      name: this.name,
      description: this.description,
      price: Number(this.price),
      category: this.category,
      image: this.image || 'https://images.unsplash.com/photo-1526738549149-8e07eca6c147?w=400',
      isAvailable: this.isAvailable,
      discount: Number(this.discount)
    };

    this.productService.addProduct(newProduct);
    this.router.navigate(['/products']);
  }
}