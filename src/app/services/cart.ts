import { Injectable } from '@angular/core';
import { CartItem, Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  // array all cart products
  private items: CartItem[] = [];

  // add product in cart
  addToCart(item: Product) {
    const existing = this.items.find((i) => i.id === item.id);
    if (existing) {
      existing.quantity++;
    } else {
      this.items.push({ ...item, quantity: 1 });
    }
  }

  // reduce quantity or remove product
  removeFromCart(item: CartItem) {
    if (item.quantity > 1) {
      item.quantity--;
    } else {
      this.items = this.items.filter((i) => i.id !== item.id);
    }
  }

  // remove from cart regardless of quantity.
  removeAllFromCart(item: CartItem) {
    this.items = this.items.filter((i) => i.id !== item.id);
  }

  // get all items from cart for componet array
  getItems(): CartItem[] {
    return this.items;
  }

  // total quantity of items
  getTotalCount() {
    return this.items
      .reduce((sum, item) => sum + item.quantity, 0);
  }

  // total price of items
  getTotalPrice() {
    return this.items
      .reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  // remove all prodcuts from cart
  clearCart() {
    this.items = [];
  }
}
