import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProductService } from '../../services/product';
import { Category } from '../../models/category';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [ RouterLink ],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  categories: Category[] = []

  constructor(private productService: ProductService,
              private cdr: ChangeDetectorRef) { }

  ngOnInit() {
    this.productService.getCategories().subscribe(res => {
      this.categories = res;
      this.cdr.detectChanges();
    })
  }
}
