import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Product } from '../models/product';
import { ProductService } from '../product.service';
@Component({
  selector: 'app-produc-details',
  standalone: false,
  styleUrl: './produc-details.css',
  templateUrl: './produc-details.html',
})
export class ProducDetails implements OnInit {

  product?: Product;

  finalPrice = 0;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.product = this.productService.getProducts().find( product => product.id === id);

    if (this.product) {
      this.finalPrice = this.product.price -(this.product.price * this.product.discount / 100);
    }
  }

  goBack() {
    this.router.navigate(['/products']);
  }

}