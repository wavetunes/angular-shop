import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root',
})
export class FavoritesService {
  private storageKey = 'favorites';
  private items: Product[] = [];
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.items = this.loadFromStorage();
  }

  private loadFromStorage(): Product[] {
    if (!this.isBrowser) return [];
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  private saveToStorage() {
    if (!this.isBrowser) return;
    localStorage.setItem(this.storageKey, JSON.stringify(this.items));
  }

  addToFavorites(item: Product) {
    if (!this.isFavorite(item.id)) {
      this.items.push(item);
      this.saveToStorage();
    }
  }

  removeFromFavorites(id: number) {
    this.items = this.items.filter((i) => i.id !== id);
    this.saveToStorage();
  }

  toggleFavorite(item: Product) {
    if (this.isFavorite(item.id)) {
      this.removeFromFavorites(item.id);
    } else {
      this.addToFavorites(item);
    }
  }

  isFavorite(id: number): boolean {
    return this.items.some((i) => i.id === id);
  }

  getItems(): Product[] {
    return this.items;
  }

  getTotalCount() {
    return this.items.length;
  }
}
