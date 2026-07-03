import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FavoritesService } from '../../services/favorites';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';

@Component({
  selector: 'app-favorites',
  imports: [RouterLink],
  templateUrl: './favorites.html',
  styleUrl: './favorites.scss',
})
export class Favorites {
  constructor(
    private favoritesService: FavoritesService,
    private cartService: CartService,
  ) {}

  get items(): Product[] {
    return this.favoritesService.getItems();
  }

  removeFromFavorites(id: number) {
    this.favoritesService.removeFromFavorites(id);
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }
}
