import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService} from '../../services/cart';
import { Product } from '../../models/product';
import { FavoritesService } from '../../services/favorites';

@Component({
  selector: 'app-product-detail',
  imports: [],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetail implements OnInit {
  product: Product | null = null;
  quantity = 1;
  selectedImage: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private productService: ProductService,
    private cartService: CartService,
    private cdr: ChangeDetectorRef,
    private favoriteService: FavoritesService,
  ) {}

  ngOnInit() {
    this.route.params.subscribe((params) => {
      const id = Number(params['id']);
      this.productService.getProductById(id).subscribe((data) => {
        this.product = data;
        this.selectedImage = data.images?.[0] || data.thumbnail;
        this.cdr.detectChanges();
      });
    });
  }

  selectImage(img: string) {
    this.selectedImage = img;
  }

  addToCart() {
    if (this.product) {
      for (let i = 0; i < this.quantity; i++) {
        this.cartService.addToCart(this.product);
      }
    }
  }

  increaseQuantity() {
    this.quantity++;
  }

  decreaseQuantity() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  toggleFavorite(product: Product) {
    this.favoriteService.toggleFavorite(product);
  }

  isFavorite(id: number) {
    return this.favoriteService.isFavorite(id);
  }
}
