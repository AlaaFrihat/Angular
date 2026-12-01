import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Laptop',
      description: 'High performance laptop for work, coding, and study.',
      price: 850,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'Smartphone',
      description: 'Modern smartphone with OLED display and fast charging.',
      price: 450,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Headphones',
      description: 'Wireless noise-canceling headphones with deep bass.',
      price: 120,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      isAvailable: false,
      discount: 10
    },
    {
      id: 4,
      name: 'Smart Watch',
      description: 'Fitness smart watch with heart rate and sleep tracking.',
      price: 180,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
      isAvailable: true,
      discount: 20
    },
    {
      id: 5,
      name: 'Tablet',
      description: 'Lightweight 11-inch tablet ideal for reading and media.',
      price: 300,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400',
      isAvailable: false,
      discount: 5
    },
    {
      id: 6,
      name: 'Keyboard',
      description: 'Mechanical backlit keyboard with responsive switches.',
      price: 65,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Gaming Mouse',
      description: 'Ergonomic RGB gaming mouse with adjustable DPI.',
      price: 45,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
      isAvailable: true,
      discount: 10
    },
    {
      id: 8,
      name: 'Monitor',
      description: '27-inch Full HD IPS monitor with slim bezels.',
      price: 220,
      category: 'Electronics',
      image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?w=400',
      isAvailable: false,
      discount: 0
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index] = updatedProduct;
    }
  }

  deleteProduct(id: number): void {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products.splice(index, 1);
    }
  }
  getProductsObservable(): Observable<Product[]> {
    return of(this.products);
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    const total = this.products.length;
    const available = this.products.filter(p => p.isAvailable).length;
    return of({ total, available });
  }
}