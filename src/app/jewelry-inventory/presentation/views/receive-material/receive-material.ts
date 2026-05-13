import { Component, inject, signal, ElementRef, ViewChild, OnDestroy } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslateService, TranslatePipe } from '@ngx-translate/core';
import { JewelryStore } from '../../../application/jewelry.store';

@Component({
  selector: 'app-receive-material',
  standalone: true,
  imports: [FormsModule, TranslatePipe],
  templateUrl: './receive-material.html',
})
export class ReceiveMaterial implements OnDestroy {
  private store     = inject(JewelryStore);
  private translate = inject(TranslateService);

  @ViewChild('videoEl') videoEl?: ElementRef<HTMLVideoElement>;

  batchId = signal('');
  result  = signal<{ success: boolean; error?: string } | null>(null);
  loading = signal(false);

  cameraActive  = signal(false);
  cameraError   = signal<string | null>(null);
  cameraLoading = signal(false);

  private stream: MediaStream | null = null;

  readonly today = new Date().toLocaleDateString('es-PE', { day: '2-digit', month: '2-digit', year: 'numeric' });

  readonly TIMELINE_STEPS = [
    { event: 'MineralExtracted',  label: 'Extracción Mineral',      icon: 'ti-pickaxe',  dot: 'blue'  },
    { event: 'TransportStarted',  label: 'Transporte Iniciado',      icon: 'ti-truck',    dot: 'blue'  },
    { event: 'LocationUpdated',   label: 'Ubicación Actualizada',    icon: 'ti-map-pin',  dot: 'amber' },
    { event: 'BatchReceived',     label: 'Lote Recibido en Joyería', icon: 'ti-inbox',    dot: 'green' },
  ];

  async activateCamera(): Promise<void> {
    this.cameraLoading.set(true);
    this.cameraError.set(null);
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      this.cameraActive.set(true);
      setTimeout(() => {
        const video = this.videoEl?.nativeElement;
        if (video) { video.srcObject = this.stream; video.play(); }
      }, 50);
    } catch {
      this.cameraError.set(this.translate.instant('receive.camera-denied'));
    } finally {
      this.cameraLoading.set(false);
    }
  }

  stopCamera(): void {
    this.stream?.getTracks().forEach(t => t.stop());
    this.stream = null;
    this.cameraActive.set(false);
  }

  receive(): void {
    if (!this.batchId().trim()) return;
    this.loading.set(true);
    this.result.set(null);
    setTimeout(() => {
      const res = this.store.receiveMaterial(this.batchId().trim());
      this.result.set(res);
      this.loading.set(false);
    }, 600);
  }

  reset(): void {
    this.result.set(null);
    this.batchId.set('');
  }

  ngOnDestroy(): void {
    this.stopCamera();
  }
}
