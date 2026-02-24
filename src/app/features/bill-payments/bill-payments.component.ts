import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { BillPaymentService } from '../../core/services/bill-payment.service';
import { BillPayment } from '../../core/models/bill-payment.model';

@Component({
  selector: 'app-bill-payments',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container">
      <h2>Bill Payments</h2>
      <div *ngIf="loading">Loading bills...</div>
      <div *ngIf="!loading && bills.length === 0">No bills found.</div>
      <ul *ngIf="!loading && bills.length > 0">
        <li *ngFor="let b of bills">#{{b.billPaymentId}} - {{b.billProvider}} - {{b.amount | number:'1.2-2'}}</li>
      </ul>
    </section>
  `
})
export class BillPaymentsComponent implements OnInit {
  bills: BillPayment[] = [];
  loading = false;

  constructor(private billService: BillPaymentService) {}

  ngOnInit(): void {
    // Use demo account id 1 to fetch
    this.loading = true;
    this.billService.getBillsByAccount(1).subscribe({
      next: (res) => { this.bills = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
