import { Component, inject, signal, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { TranslatePipe } from '@ngx-translate/core';
import { MineralStore, MineralBatch } from '../../../application/mineral.store';

interface QrResult {
  success: boolean;
  url?: string;
  expiresAt?: string;
  error?: string;
}

/**
 * Generate-QR view.
 * Lets the operator select a batch and generate a certified QR code.
 * Calls store.generateQr() and handles 422 errors (blocked / incomplete batch).
 */
@Component({
  selector: 'app-generate-qr',
  imports: [FormsModule, DatePipe, TranslatePipe],
  templateUrl: './generate-qr.html',
  styleUrl: './generate-qr.css',
})
export class GenerateQr implements OnInit {
  private store = inject(MineralStore);
  private route  = inject(ActivatedRoute);

  readonly batches = this.store.batches;

  selectedBatchId = '';
  qrResult = signal<QrResult | null>(null);
  isLoading = signal(false);
  readonly encodeURIComponent = encodeURIComponent;

  ngOnInit(): void {
    // Pre-select batch if provided as query param (e.g. from dashboard)
    this.route.queryParams.subscribe(params => {
      if (params['batchId']) {
        this.selectedBatchId = params['batchId'];
      }
    });
  }

  get selectedBatch(): MineralBatch | undefined {
    return this.batches().find(b => b.batchId === this.selectedBatchId);
  }

  onGenerate(): void {
    if (!this.selectedBatchId) return;

    this.isLoading.set(true);
    this.qrResult.set(null);

    // Simulate brief async delay for realism
    setTimeout(() => {
      const outcome = this.store.generateQr(this.selectedBatchId);
      if (!outcome) {
        this.qrResult.set({ success: false, error: 'Lote no encontrado.' });
      } else {
        this.qrResult.set({ success: true, url: outcome.url, expiresAt: outcome.expiresAt });
      }
      this.isLoading.set(false);
    }, 600);
  }

  onReset(): void {
    this.qrResult.set(null);
    this.selectedBatchId = '';
  }
}
