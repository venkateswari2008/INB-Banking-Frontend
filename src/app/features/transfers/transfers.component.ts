import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MoneyTransferService } from '../../core/services/money-transfer.service';
import { MoneyTransfer } from '../../core/models/money-transfer.model';

@Component({
  selector: 'app-transfers',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container">
      <h2>Money Transfers</h2>
      <div *ngIf="loading">Loading transfers...</div>
      <div *ngIf="!loading && transfers.length === 0">No transfers found.</div>
      <ul *ngIf="!loading && transfers.length > 0">
        <li *ngFor="let t of transfers">#{{t.transferId}} - {{t.amount | number:'1.2-2'}} to {{t.toAccountNumber}} ({{t.transferStatus}})</li>
      </ul>
    </section>
  `
})
export class TransfersComponent implements OnInit {
  transfers: MoneyTransfer[] = [];
  loading = false;

  constructor(private transferService: MoneyTransferService) {}

  ngOnInit(): void {
    // Use demo account id 1 to fetch
    this.loading = true;
    this.transferService.getTransfersByAccount(1).subscribe({
      next: (res) => { this.transfers = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
