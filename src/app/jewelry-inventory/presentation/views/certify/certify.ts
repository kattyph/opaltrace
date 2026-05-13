import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { JewelryStore, JewelryProduct } from '../../../application/jewelry.store';

interface ValidationCheck {
  label: string;
  passed: boolean;
  detail: string;
}

@Component({
  selector: 'app-certify',
  standalone: true,
  imports: [FormsModule, DatePipe, TranslatePipe],
  templateUrl: './certify.html',
})
export class Certify {
  private store     = inject(JewelryStore);
  private translate = inject(TranslateService);

  readonly certifiableProducts = this.store.certifiedStock;
  readonly certificates        = this.store.certificates;

  selectedProductId = signal<string>('');
  certifyResult     = signal<{ success: boolean; certId?: string; error?: string } | null>(null);

  readonly selectedProduct = computed<JewelryProduct | null>(() => {
    const id = this.selectedProductId();
    return this.certifiableProducts().find(p => p.productId === id) ?? null;
  });

  readonly REQUIRED_EVENT_TYPES = [
    'MineralExtracted', 'TransportStarted', 'LocationUpdated', 'BatchReceived',
  ] as const;

  readonly validationChecks = computed<ValidationCheck[]>(() => {
    const product = this.selectedProduct();
    if (!product) return [];

    const presentEvents = (product.events ?? []).map(e => e.type);
    const eventsPresent = this.REQUIRED_EVENT_TYPES.every(t => presentEvents.includes(t));

    return [
      {
        label: this.translate.instant('certify.check-source'),
        passed: product.isCertifiedSource,
        detail: product.isCertifiedSource
          ? this.translate.instant('certify.check-source-ok')
          : this.translate.instant('certify.check-source-fail'),
      },
      {
        label: this.translate.instant('certify.check-blocked'),
        passed: !product.isBlocked,
        detail: !product.isBlocked
          ? this.translate.instant('certify.check-blocked-ok')
          : this.translate.instant('certify.check-blocked-fail'),
      },
      {
        label: this.translate.instant('certify.check-events'),
        passed: eventsPresent,
        detail: eventsPresent
          ? this.translate.instant('certify.check-events-ok')
          : `${this.translate.instant('certify.check-events-missing')}: ${this.REQUIRED_EVENT_TYPES.filter(t => !presentEvents.includes(t)).join(', ')}`,
      },
    ];
  });

  readonly allChecksPassed = computed(() =>
    this.validationChecks().length > 0 && this.validationChecks().every(c => c.passed)
  );

  certify(): void {
    const id = this.selectedProductId();
    if (!id) return;
    const result = this.store.certifyProduct(id);
    this.certifyResult.set(result);
  }

  reset(): void {
    this.certifyResult.set(null);
    this.selectedProductId.set('');
  }
}
