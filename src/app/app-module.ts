import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Home } from './home/home';
import { Products } from './products/products';
import { Categories } from './categories/categories';
import { ProducDetails } from './produc-details/produc-details';
import { SpecialOffers } from './special-offers/special-offers';
import { NotFound } from './not-found/not-found';

@NgModule({
  declarations: [App, Home, Products, Categories, ProducDetails, SpecialOffers, NotFound],
  imports: [BrowserModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideClientHydration()],
  bootstrap: [App],
})
export class AppModule {}
