import { Component, OnInit, inject } from '@angular/core';
import { CartItem } from '../models/cart.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-cart',
  standalone: false,
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  private storeService = inject(StoreService);

  items: CartItem[] = [];

  ngOnInit(): void {
    this.storeService.cart$.subscribe((cartItems) => {
      this.items = cartItems;
    });
  }

  getUnitPrice(item: CartItem): number {
    return item.product.discountPercentage > 0
      ? this.storeService.getDiscountedPrice(item.product)
      : item.product.price;
  }

  getSubtotal(item: CartItem): number {
    return this.getUnitPrice(item) * item.quantity;
  }

  getGrandTotal(): number {
    return this.items.reduce((sum, item) => sum + this.getSubtotal(item), 0);
  }

  increaseQty(item: CartItem): void {
    this.storeService.updateQuantity(item.product.id, item.quantity + 1);
  }

  decreaseQty(item: CartItem): void {
    this.storeService.updateQuantity(item.product.id, item.quantity - 1);
  }

  removeItem(productId: number): void {
    this.storeService.removeFromCart(productId);
  }
}