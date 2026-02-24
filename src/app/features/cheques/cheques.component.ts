import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChequeService } from '../../core/services/cheque.service';
import { ChequeDeposit } from '../../core/models/cheque.model';

@Component({
  selector: 'app-cheques',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container">
      <h2>Cheques</h2>
      <div *ngIf="loading">Loading cheques...</div>
      <div *ngIf="!loading && cheques.length === 0">No cheques found.</div>
      <ul *ngIf="!loading && cheques.length > 0">
        <li *ngFor="let c of cheques">#{{c.chequId}} - {{c.amount | number:'1.2-2'}} - {{c.status}}</li>
      </ul>
    </section>
  `
})
export class ChequesComponent implements OnInit {
  cheques: ChequeDeposit[] = [];
  loading = false;

  constructor(private chequeService: ChequeService) {}

  ngOnInit(): void {
    // Use demo account id 1 to fetch
    this.loading = true;
    this.chequeService.getChequesByAccount(1).subscribe({
      next: (res) => { this.cheques = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
