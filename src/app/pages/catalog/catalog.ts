import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, ParamMap } from '@angular/router';
import { ProductService } from '../../services/product';
import { CartService } from '../../services/cart';
import { Product } from '../../models/product';
import { RouterLink } from '@angular/router';
import { Sidebar } from '../../components/sidebar/sidebar';
import { Router } from '@angular/router';
import { combineLatest } from 'rxjs';
import { FavoritesService } from '../../services/favorites';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog, ConfirmDialogData } from '../../components/confirm-dialog/confirm-dialog';
import { AdBanner } from '../../components/ad-banner/ad-banner';

@Component({
  selector: 'app-catalog',
  imports: [RouterLink, Sidebar, AdBanner],
  templateUrl: './catalog.html',
  styleUrl: './catalog.scss',
})
export class Catalog implements OnInit {
  products: Product[] = [];
  currentPage = 1;
  limit = 12;
  total = 0;
  slug: string | null = null;
  searchQuery: string | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private productService: ProductService,
    private cdr: ChangeDetectorRef,
    private cartService: CartService,
    private favoritesService: FavoritesService,
    private dialog: MatDialog,
  ) {}

  private updatePageInUrl() {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { page: this.currentPage },
      queryParamsHandling: 'merge',
    });
  }

  ngOnInit() {
    combineLatest([this.route.paramMap, this.route.queryParamMap]).subscribe(
      ([params, queryParams]) => {
        this.slug = params.get('slug');

        const pageFromUrl = Number(queryParams.get('page'));
        this.currentPage = pageFromUrl > 0 ? pageFromUrl : 1;

        this.searchQuery = queryParams.get('q') || null;

        this.loadProducts();
        this.cdr.detectChanges();
      },
    );
  }

  loadProducts() {
    if (this.searchQuery) {
      this.productService
        .searchProduct(this.searchQuery, this.currentPage, this.limit)
        .subscribe((data) => {
          this.products = data.products;
          this.total = data.total;
          this.cdr.detectChanges();
        });
    } else if (this.slug) {
      this.productService
        .getProductByCategory(this.slug, this.currentPage, this.limit)
        .subscribe((data) => {
          this.products = data.products;
          this.total = data.total;
          this.cdr.detectChanges();
        });
    } else {
      this.productService.getProducts(this.currentPage, this.limit).subscribe((data) => {
        this.products = data.products;
        this.total = data.total;
        this.cdr.detectChanges();
      });
    }
  }

  get totalPages() {
    return Math.ceil(this.total / this.limit);
  }

  nextPage() {
    if (this.currentPage < this.totalPages) {
      this.currentPage += 1;
      this.loadProducts();
      this.updatePageInUrl();
      this.cdr.detectChanges();
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadProducts();
      this.updatePageInUrl();
      this.cdr.detectChanges();
    }
  }

  addToCart(product: Product) {
    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: { product, message: 'Add this product to cart?' },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.cartService.addToCart(product);
      }
    });
  }

  toggleFavorite(product: Product) {
    const message = this.isFavorite(product.id)
      ? 'Remove this product from favorites?'
      : 'Add this product to favorites?';

    const dialogRef = this.dialog.open<ConfirmDialog, ConfirmDialogData, boolean>(ConfirmDialog, {
      data: { product, message },
    });

    dialogRef.afterClosed().subscribe((confirmed) => {
      if (confirmed) {
        this.favoritesService.toggleFavorite(product);
        this.cdr.detectChanges();
      }
    });
  }

  isFavorite(id: number) {
    return this.favoritesService.isFavorite(id);
  }
}
