import { Component,OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})

  export class Home implements OnInit {

  products: Product[] = [];

  totalProducts = 0;
  availableProducts = 0;
  discountedProducts = 0;

  constructor(private productService: ProductService) {}

  ngOnInit() {

   
    this.products = this.productService.getProducts();
    this.totalProducts = this.products.length;
    this.availableProducts = this.products.filter(product => product.isAvailable).length;
    this.discountedProducts = this.products.filter(product => product.discount > 0).length;

  }
}

