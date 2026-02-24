import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TransactionService } from '../../core/services/transaction.service';
import { Transaction } from '../../core/models/transaction.model';

@Component({
  selector: 'app-transactions',
  standalone: true,
  imports: [CommonModule],
  template: `
    <section class="container">
      <h2>Recent Transactions</h2>
      <div *ngIf="loading">Loading transactions...</div>
      <div *ngIf="!loading && transactions.length === 0">No transactions found.</div>
      <table *ngIf="!loading && transactions.length > 0" class="table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Type</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Status</th>
            <th>Description</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let t of transactions">
            <td>{{ t.transactionId }}</td>
            <td>{{ t.transactionType }}</td>
            <td>{{ t.amount | number:'1.2-2' }}</td>
            <td>{{ t.transactionDate | date:'short' }}</td>
            <td>{{ t.status }}</td>
            <td>{{ t.description }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  `
})
export class TransactionsComponent implements OnInit {
  @Input() accountId = 0;
  transactions: Transaction[] = [];
  loading = false;

  constructor(private txService: TransactionService) {}

  ngOnInit(): void {
    // If no account id is provided, try 1 to demo
    const id = this.accountId || 1;
    this.loading = true;
    this.txService.getTransactions(id).subscribe({
      next: (res) => { this.transactions = res; this.loading = false; },
      error: () => { this.loading = false; }
    });
  }
}
