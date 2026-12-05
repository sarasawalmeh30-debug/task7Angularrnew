import { Component,OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {

  offers: Product[] = [];

  constructor(private productService: ProductService) {}

  ngOnInit() {
    this.offers = this.productService.getProducts().filter(product => product.discount > 0);
  }

  getFinalPrice(product: Product): number {
    return product.price - (product.price * product.discount / 100);
  }

}