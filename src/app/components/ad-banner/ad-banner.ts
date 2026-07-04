import { Component, Inject, PLATFORM_ID, signal } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-ad-banner',
  imports: [MatIconModule, MatIconButton],
  templateUrl: './ad-banner.html',
  styleUrl: './ad-banner.scss',
})
export class AdBanner {
  private storageKey = 'adBannerDismissed';
  private isBrowser: boolean;

  dismissed = signal(false);

  constructor(@Inject(PLATFORM_ID) platformId: Object) {
    this.isBrowser = isPlatformBrowser(platformId);
    this.dismissed.set(this.isBrowser && sessionStorage.getItem(this.storageKey) === 'true');
  }

  dismiss() {
    this.dismissed.set(true);
    if (this.isBrowser) {
      sessionStorage.setItem(this.storageKey, 'true');
    }
  }
}
