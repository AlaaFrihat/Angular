import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Cart } from './cart/cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';

@NgModule({
  declarations: [
    App,
    Products,
    Categories,
    ProductDetails,
    SpecialOffers,
    Cart,
    Checkout,
    OrderConfirmation,
    ProductManagement,
    EditProduct,
  ],
  imports: [
    BrowserModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,
  ],
  providers: [provideHttpClient()],
  bootstrap: [App],
})
export class AppModule {}