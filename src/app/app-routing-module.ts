import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './products/products';
import { ProducDetails } from './produc-details/produc-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Home } from './home/home';
import { Categories } from './categories/categories';

const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'products', component: Products },
  { path: 'categories', component: Categories },
  { path: 'products/:id', component: ProducDetails },
  { path: 'special-offers', component: SpecialOffers },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
