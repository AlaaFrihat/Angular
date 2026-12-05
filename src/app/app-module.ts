import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { HeaderComponent } from './header-component/header-component';
import { NavbarComponent } from './navbar-component/navbar-component';
import { ProductListComponent } from './product-list-component/product-list-component';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { FooterComponent } from './footer-component/footer-component';
import { ShoppingCartComponent } from './shopping-cart-component/shopping-cart-component';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
import { AddProduct } from './add-product/add-product';
import { FormsModule } from '@angular/forms';
import { SpecialOffers } from './special-offers/special-offers';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@NgModule({
  declarations: [
    App,
    HeaderComponent,
    NavbarComponent,
    ProductListComponent,
    ProductDetailsComponent,
    FooterComponent,
    ShoppingCartComponent,
    Home,
    Products,
    Categories,
    NotFound,
    AddProduct,
    SpecialOffers,
  ],
  imports: [BrowserModule, AppRoutingModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
