import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProductBadge } from './product-badge';

describe('ProductBadge', () => {
  let component: ProductBadge;
  let fixture: ComponentFixture<ProductBadge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProductBadge],
    }).compileComponents();

    fixture = TestBed.createComponent(ProductBadge);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('defaults to a "New" label for type "new"', () => {
    component.type = 'new';
    expect(component.text).toBe('New');
  });

  it('defaults to a "Sale" label for type "sale"', () => {
    component.type = 'sale';
    expect(component.text).toBe('Sale');
  });

  it('uses the custom label when provided', () => {
    component.type = 'sale';
    component.label = '-20%';
    expect(component.text).toBe('-20%');
  });
});
