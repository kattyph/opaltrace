import { Component, inject, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { TranslatePipe } from '@ngx-translate/core';
import { Router } from '@angular/router';
import { MineralStore, MineralBatch, MineralType } from '../../../application/mineral.store';

@Component({
  selector: 'app-my-batches',
  standalone: true,
  imports: [FormsModule, DatePipe, TranslatePipe],
  templateUrl: './my-batches.html',
})
export class MyBatches {
  private store  = inject(MineralStore);
  private router = inject(Router);

  readonly allBatches = this.store.batches;

  searchId      = signal('');
  filterMineral = signal<MineralType | ''>('');
  filterState   = signal('');

  readonly mineralOptions: Array<MineralType | ''> = ['', 'Oro', 'Plata', 'Cobre', 'Zinc'];
  readonly stateOptions = ['', 'En Origen', 'En Tránsito', 'En Planta', 'Bloqueado', 'Certificado'];

  readonly filtered = computed(() => {
    let batches = this.allBatches();
    const id = this.searchId().trim().toLowerCase();
    if (id) batches = batches.filter(b => b.batchId.toLowerCase().includes(id));
    const min = this.filterMineral();
    if (min) batches = batches.filter(b => b.mineral === min);
    const state = this.filterState();
    if (state === 'Bloqueado') {
      batches = batches.filter(b => b.isBlocked);
    } else if (state) {
      batches = batches.filter(b => !b.isBlocked && b.status === state);
    }
    return batches;
  });

  statusBadgeClass(b: MineralBatch): string {
    if (b.isBlocked) return 'batch-status bloqueado';
    switch (b.status) {
      case 'En Origen':   return 'batch-status en-origen';
      case 'En Tránsito': return 'batch-status en-transito';
      case 'En Planta':   return 'batch-status en-planta';
      case 'Certificado': return 'batch-status certificado';
      default:            return 'batch-status';
    }
  }

  statusLabel(b: MineralBatch): string {
    if (b.isBlocked) return 'Bloqueado';
    return b.status;
  }

  canShowCertificate(b: MineralBatch): boolean {
    return !b.isBlocked;
  }

  goToRegister(): void {
    this.router.navigate(['/mineral/register']);
  }

  goToCertificate(batchId: string): void {
    this.router.navigate(['/mineral/certificate', batchId]);
  }
}
