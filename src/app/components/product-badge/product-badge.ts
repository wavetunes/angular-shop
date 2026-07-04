import { Component, Input } from '@angular/core';

export type ProductBadgeType = 'new' | 'sale';

@Component({
  selector: 'app-product-badge',
  imports: [],
  templateUrl: './product-badge.html',
  styleUrl: './product-badge.scss',
})
export class ProductBadge {
  @Input() type: ProductBadgeType = 'new';
  @Input() label?: string;

  get text(): string {
    if (this.label) {
      return this.label;
    }
    return this.type === 'sale' ? 'Sale' : 'New';
  }
}
