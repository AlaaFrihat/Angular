import { Component, OnInit, inject } from '@angular/core';
import { ConfirmedOrder } from '../models/cart.model';
import { StoreService } from '../services/store';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  templateUrl: './order-confirmation.html',
  styleUrl: './order-confirmation.css',
})
export class OrderConfirmation implements OnInit {
  private storeService = inject(StoreService);

  order: ConfirmedOrder | null = null;

  ngOnInit(): void {
    this.order = this.storeService.getConfirmedOrder();
  }

  getItemPrice(item: ConfirmedOrder['items'][number]): number {
    return item.product.discountPercentage > 0
      ? this.storeService.getDiscountedPrice(item.product)
      : item.product.price;
  }
}