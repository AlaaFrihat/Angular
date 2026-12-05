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
      name: 'ProBook Laptop 15',
      description: 'High-performance laptop for work and multitasking.',
      price: 850,
      category: 'Laptops',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400',
      isAvailable: true,
      discount: 15
    },
    {
      id: 2,
      name: 'UltraBook Air 14',
      description: 'Lightweight ultrabook with long battery life.',
      price: 990,
      category: 'Laptops',
      image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 3,
      name: 'Galaxy Note X',
      description: 'Flagship smartphone with high-refresh AMOLED display.',
      price: 620,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400',
      isAvailable: true,
      discount: 10
    },
    {
      id: 4,
      name: 'PixelEdge 5G',
      description: 'Fast 5G smartphone with advanced night photography.',
      price: 510,
      category: 'Smartphones',
      image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400',
      isAvailable: false,
      discount: 0
    },
    {
      id: 5,
      name: 'Studio Wireless Headphones',
      description: 'Active noise-cancelling over-ear headphones.',
      price: 140,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
      isAvailable: true,
      discount: 20
    },
    {
      id: 6,
      name: 'USB-C Multiport Hub',
      description: 'Compact hub with HDMI, USB 3.0, and card reader ports.',
      price: 45,
      category: 'Accessories',
      image: 'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 7,
      name: 'Mechanical Gaming Keyboard',
      description: 'RGB mechanical keyboard with tactile switches.',
      price: 95,
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400',
      isAvailable: true,
      discount: 12
    },
    {
      id: 8,
      name: 'Pro Gaming Mouse',
      description: 'Lightweight wireless gaming mouse with high DPI sensor.',
      price: 65,
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400',
      isAvailable: false,
      discount: 5
    },
    {
      id: 9,
      name: 'Gaming Headset 7.1',
      description: 'Surround sound headset built for competitive gaming.',
      price: 80,
      category: 'Gaming',
      image: 'https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 10,
      name: 'Smart Air Fryer 6L',
      description: 'Digital air fryer for healthier and faster cooking.',
      price: 110,
      category: 'Home Appliances',
      image: 'https://images.unsplash.com/photo-1585515320310-259814833e62?w=400',
      isAvailable: true,
      discount: 18
    },
    {
      id: 11,
      name: 'Cordless Stick Vacuum',
      description: 'High-suction cordless vacuum for quick home cleaning.',
      price: 175,
      category: 'Home Appliances',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400',
      isAvailable: true,
      discount: 0
    },
    {
      id: 12,
      name: 'Smart Espresso Maker',
      description: 'Compact espresso machine with milk frother.',
      price: 230,
      category: 'Home Appliances',
      image: 'https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400',
      isAvailable: false,
      discount: 8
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