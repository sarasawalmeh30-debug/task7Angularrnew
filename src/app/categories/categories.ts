import { Component,OnInit } from '@angular/core';
import { Product } from '../models/product';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories implements OnInit {

  products: Product[] = [];

  categories: string[] = [];

  selectedCategory: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit() {

    this.products = this.productService.getProducts();
    this.categories = [...new Set(this.products.map(product => product.category))];

  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  getCategoryProducts(): Product[] {
    return this.products.filter(product => product.category === this.selectedCategory);
  }

  getCategoryCount(category: string): number {
    return this.products.filter(product => product.category === category).length;
  }

}