import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CartService } from '../../services/cart';
import { CartItem } from '../../models/product';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class Cart implements OnInit {
  items: CartItem[] = []

  constructor(private cartService: CartService,
              private cdr: ChangeDetectorRef,
              private snackBar: MatSnackBar,
              private router: Router) { }

  ngOnInit() {
    this.items = this.cartService.getItems();
    this.cdr.detectChanges();
  }

  removeFromCart(item: CartItem) {
    this.cartService.removeFromCart(item);
    this.items = this.cartService.getItems();
    this.snackBar.open('Removed from cart', 'OK', { duration: 2000 });
    this.cdr.detectChanges();
  }

  goToCheckout() {
    this.router.navigate(['checkout']);
  }

  get totalPrice() {
    return this.cartService.getTotalPrice();
  }
}
