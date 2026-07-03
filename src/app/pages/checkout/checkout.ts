import { Component } from '@angular/core';
import { MatStepperModule } from '@angular/material/stepper';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CartService} from '../../services/cart';
import { CartItem } from '../../models/product';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-checkout',
  imports: [
    MatStepperModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
  ],

  templateUrl: './checkout.html',
  styleUrl: './checkout.scss',
})
export class Checkout {
  contactForm: FormGroup;
  deliveryForm: FormGroup;
  items: CartItem[] = [];

  constructor(
    private cartService: CartService,
    private fb: FormBuilder,
    private snackBar: MatSnackBar,
    private router: Router,
    private authService: AuthService,
  ) {
    const currentUser = this.authService.getCurrentUser();

    this.contactForm = fb.group({
      firstName: [currentUser?.firstName || '', Validators.required],
      lastName: [currentUser?.lastName || '', Validators.required],
      email: [currentUser?.email || '', Validators.required],
      phone: ['', Validators.required],
    });

    this.deliveryForm = this.fb.group({
      address: ['', Validators.required],
      city: ['', Validators.required],
    });

    this.items = this.cartService.getItems();
  }

  confirmOrder() {
    this.snackBar.open('Order confirmed successfully.', 'OK', {
      duration: 3000,
      panelClass: ['success-snackbar'],
    });

    this.cartService.clearCart();

    setTimeout(() => {
      this.router.navigate(['/catalog']);
    }, 1500);
  }

  markContactFormTouched() {
    this.contactForm.markAllAsTouched();
  }

  markDeliveryFormTouched() {
    this.deliveryForm.markAllAsTouched();
  }
}
