import { Injectable } from '@angular/core';
import { Product } from '../app/models/product';
@Injectable({
  providedIn: 'root'
})

export class ProductService {

  products: Product[] = [

    {
      id: 1,
      name: 'HP Laptop',
      description: 'HP laptop with 16GB RAM',
      price: 700,
      category: 'Laptops',
      image: '',
      isAvailable: true,
      discount: 10
    },

    {
      id: 2,
      name: 'Dell Laptop',
      description: 'Dell laptop for work',
      price: 850,
      category: 'Laptops',
      image: '',
      isAvailable: true,
      discount: 5
    },

    {
      id: 3,
      name: 'iPhone 15',
      description: 'Apple smartphone',
      price: 900,
      category: 'Smartphones',
      image: '',
      isAvailable: true,
      discount: 15
    },

    {
      id: 4,
      name: 'Samsung S24',
      description: 'Samsung smartphone',
      price: 750,
      category: 'Smartphones',
      image: '',
      isAvailable: true,
      discount: 0
    },

    {
      id: 5,
      name: 'Wireless Mouse',
      description: 'Wireless computer mouse',
      price: 25,
      category: 'Accessories',
      image: '',
      isAvailable: true,
      discount: 5
    },

    {
      id: 6,
      name: 'Headphones',
      description: 'High quality headphones',
      price: 60,
      category: 'Accessories',
      image: '',
      isAvailable: true,
      discount: 10
    },

    {
      id: 7,
      name: 'PlayStation 5',
      description: 'Gaming console',
      price: 500,
      category: 'Gaming',
      image: '',
      isAvailable: true,
      discount: 0
    },

    {
      id: 8,
      name: 'Gaming Keyboard',
      description: 'RGB mechanical keyboard',
      price: 80,
      category: 'Gaming',
      image: '',
      isAvailable: true,
      discount: 10
    },

    {
      id: 9,
      name: 'Air Fryer',
      description: 'Electric air fryer',
      price: 100,
      category: 'Home Appliances',
      image: '',
      isAvailable: true,
      discount: 15
    },

    {
      id: 10,
      name: 'Coffee Machine',
      description: 'Automatic coffee machine',
      price: 150,
      category: 'Home Appliances',
      image: '',
      isAvailable: true,
      discount: 5
    },

    {
      id: 11,
      name: 'Lenovo Laptop',
      description: 'Lenovo laptop for students',
      price: 650,
      category: 'Laptops',
      image: '',
      isAvailable: false,
      discount: 0
    },

    {
      id: 12,
      name: 'Xbox Controller',
      description: 'Wireless gaming controller',
      price: 55,
      category: 'Gaming',
      image: '',
      isAvailable: true,
      discount: 10
    }

  ];
   getProducts(): Product[] {
    return this.products;
  }

}
