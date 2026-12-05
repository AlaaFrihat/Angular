import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { SpecialOffers } from './special-offers/special-offers';
import { ProductDetailsComponent } from './product-details-component/product-details-component';
import { AddProduct } from './add-product/add-product';
import { NotFound } from './not-found/not-found';

const routes: Routes = [
  { path: '', component: Home, pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'special-offers', component: SpecialOffers },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'add-product', component: AddProduct },
  { path: '**', component: NotFound }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}