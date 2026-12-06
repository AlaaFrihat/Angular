import { Component, OnInit, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartItem } from '../models/cart.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-checkout',
  standalone: false,
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout implements OnInit {
  private storeService = inject(StoreService);
  private router = inject(Router);

  items: CartItem[] = [];

  customerName = '';
  email = '';
  phone = '';
  deliveryAddress = '';

  isSubmitting = false;
  errorMessage = '';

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

  getTotalPrice(): number {
    return this.items.reduce((sum, item) => sum + this.getSubtotal(item), 0);
  }

  submitOrder(): void {
    this.errorMessage = '';

    if (this.items.length === 0) {
      this.errorMessage = 'Your cart is empty. Please add products before placing an order.';
      return;
    }

    if (
      !this.customerName.trim() ||
      !this.email.trim() ||
      !this.phone.trim() ||
      !this.deliveryAddress.trim()
    ) {
      this.errorMessage = 'Please fill in all required customer and delivery fields.';
      return;
    }

    this.isSubmitting = true;

    const payload = {
      userId: 1,
      products: this.items.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    };

    const snapshotItems = [...this.items];
    const snapshotTotal = this.getTotalPrice();

    this.storeService.createCartOrder(payload).subscribe({
      next: (res) => {
        this.storeService.setConfirmedOrder({
          orderId: res.id,
          customerName: this.customerName.trim(),
          email: this.email.trim(),
          phone: this.phone.trim(),
          deliveryAddress: this.deliveryAddress.trim(),
          items: snapshotItems,
          totalAmount: snapshotTotal,
          createdAt: new Date().toLocaleString(),
        });

        this.storeService.clearCart();
        this.isSubmitting = false;
        this.router.navigate(['/order-confirmation']);
      },
      error: () => {
        this.errorMessage = 'Failed to submit order to the API. Please try again.';
        this.isSubmitting = false;
      },
    });
  }
}