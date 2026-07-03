import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CartService } from '../../services/cart';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {
  searchControl = new FormControl();

  constructor(
    private cartService: CartService,
    private router: Router,
    private favoriteService: FavoritesService,
    private authService: AuthService,
  ) {}

  get totalItems() {
    return this.cartService.getTotalCount();
  }

  onSearch() {
    const query = this.searchControl.value;
    if (query) {
      this.router.navigate(['/catalog'], { queryParams: { q: query } });
    } else {
      this.router.navigate(['/catalog']);
    }
  }

  get totalFavorites() {
    return this.favoriteService.getTotalCount();
  }

  get currentUser() {
    return this.authService.getCurrentUser();
  }

  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
