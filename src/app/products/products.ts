import { Component,OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {

  products: Product[] = [];

  constructor(private productService: ProductService) {}
  
  ngOnInit() {
    this.products = this.productService.getProducts();
  }

}