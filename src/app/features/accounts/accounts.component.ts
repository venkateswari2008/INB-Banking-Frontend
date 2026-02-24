import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AccountService } from '../../core/services/account.service';
import { Account, CreateAccountRequest } from '../../core/models/account.model';

@Component({
  selector: 'app-accounts',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="container">
      <div class="header">
        <h2>My Accounts</h2>
        <button (click)="toggleCreateForm()" class="btn btn-primary">
          {{ showCreateForm ? 'Cancel' : 'Create New Account' }}
        </button>
      </div>

      <!-- Create Account Form -->
      <div *ngIf="showCreateForm" class="create-form">
        <h3>Create New Account</h3>
        <form [formGroup]="createForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label for="accountType">Account Type <span class="required">*</span></label>
            <select id="accountType" formControlName="accountType" class="form-control">
              <option value="">Select Account Type</option>
              <option value="Savings">Savings Account (3.5% Interest)</option>
              <option value="Current">Current Account</option>
            </select>
            <span *ngIf="createForm.get('accountType')?.hasError('required') && createForm.get('accountType')?.touched" class="error">
              Account type is required
            </span>
          </div>

          <div class="form-group">
            <label for="initialDeposit">Initial Deposit (₹) <span class="required">*</span></label>
            <input 
              id="initialDeposit"
              type="number" 
              formControlName="initialDeposit" 
              class="form-control"
              placeholder="Enter initial deposit amount"
              min="0"
              step="0.01"
            >
            <span *ngIf="createForm.get('initialDeposit')?.hasError('required') && createForm.get('initialDeposit')?.touched" class="error">
              Initial deposit is required
            </span>
            <span *ngIf="createForm.get('initialDeposit')?.hasError('min') && createForm.get('initialDeposit')?.touched" class="error">
              Initial deposit must be greater than 0
            </span>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-success" [disabled]="!createForm.valid || creating">
              {{ creating ? 'Creating...' : 'Create Account' }}
            </button>
            <button type="button" (click)="toggleCreateForm()" class="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>

        <!-- Success Message -->
        <div *ngIf="successMessage" class="alert alert-success">
          {{ successMessage }}
        </div>

        <!-- Error Message -->
        <div *ngIf="errorMessage" class="alert alert-error">
          {{ errorMessage }}
        </div>
      </div>

      <!-- Accounts List -->
      <div class="accounts-section">
        <div *ngIf="loading" class="loading">Loading accounts...</div>
        <div *ngIf="!loading && accounts.length === 0 && !showCreateForm" class="no-accounts">
          No accounts found. Click "Create New Account" to get started.
        </div>
        <table *ngIf="!loading && accounts.length > 0" class="table">
          <thead>
            <tr>
              <th>Account Number</th>
              <th>Type</th>
              <th>Balance</th>
              <th>Interest Rate</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            <tr *ngFor="let a of accounts">
              <td class="account-number">{{ a.accountNumber }}</td>
              <td>{{ a.accountType }}</td>
              <td class="balance">₹ {{ a.balance | number:'1.2-2' }}</td>
              <td>{{ a.interestRate }}%</td>
              <td><span class="badge" [ngClass]="'badge-' + (a.status | lowercase)">{{ a.status }}</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>
  `,
  styles: [`
    .container { 
      padding: 2rem;
      max-width: 900px;
      margin: 0 auto;
    }

    .header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 2rem;
      border-bottom: 2px solid #f0f0f0;
      padding-bottom: 1rem;
    }

    .header h2 {
      margin: 0;
      color: #333;
    }

    .create-form {
      background: #f9f9f9;
      padding: 1.5rem;
      border-radius: 8px;
      margin-bottom: 2rem;
      border-left: 4px solid #007bff;
    }

    .create-form h3 {
      margin-top: 0;
      color: #333;
    }

    .form-group {
      margin-bottom: 1rem;
    }

    .form-group label {
      display: block;
      margin-bottom: 0.5rem;
      font-weight: 500;
      color: #333;
    }

    .required {
      color: #dc3545;
    }

    .form-control {
      width: 100%;
      padding: 0.75rem;
      border: 1px solid #ddd;
      border-radius: 4px;
      font-size: 1rem;
      transition: border-color 0.3s;
    }

    .form-control:focus {
      outline: none;
      border-color: #007bff;
      box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
    }

    .error {
      color: #dc3545;
      font-size: 0.875rem;
      display: block;
      margin-top: 0.25rem;
    }

    .form-actions {
      display: flex;
      gap: 1rem;
      margin-top: 1.5rem;
    }

    .btn {
      padding: 0.75rem 1.5rem;
      border: none;
      border-radius: 4px;
      font-size: 1rem;
      cursor: pointer;
      transition: all 0.3s;
    }

    .btn-primary {
      background: #007bff;
      color: white;
    }

    .btn-primary:hover {
      background: #0056b3;
    }

    .btn-success {
      background: #28a745;
      color: white;
    }

    .btn-success:hover:not(:disabled) {
      background: #218838;
    }

    .btn-success:disabled {
      background: #ccc;
      cursor: not-allowed;
    }

    .btn-secondary {
      background: #6c757d;
      color: white;
    }

    .btn-secondary:hover {
      background: #545b62;
    }

    .alert {
      padding: 1rem;
      border-radius: 4px;
      margin-top: 1rem;
    }

    .alert-success {
      background: #d4edda;
      color: #155724;
      border: 1px solid #c3e6cb;
    }

    .alert-error {
      background: #f8d7da;
      color: #721c24;
      border: 1px solid #f5c6cb;
    }

    .accounts-section {
      margin-top: 2rem;
    }

    .loading {
      text-align: center;
      padding: 2rem;
      color: #666;
    }

    .no-accounts {
      text-align: center;
      padding: 2rem;
      color: #999;
      background: #f9f9f9;
      border-radius: 4px;
    }

    .table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 1rem;
      box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    }

    .table th {
      background: #f5f5f5;
      padding: 1rem;
      text-align: left;
      font-weight: 600;
      color: #333;
      border-bottom: 2px solid #ddd;
    }

    .table td {
      padding: 1rem;
      border-bottom: 1px solid #ddd;
    }

    .table tbody tr:hover {
      background: #f9f9f9;
    }

    .account-number {
      font-family: monospace;
      font-weight: 500;
      color: #007bff;
    }

    .balance {
      font-weight: 600;
      color: #28a745;
    }

    .badge {
      padding: 0.25rem 0.75rem;
      border-radius: 20px;
      font-size: 0.875rem;
      font-weight: 500;
    }

    .badge-active {
      background: #d4edda;
      color: #155724;
    }

    .badge-inactive {
      background: #fff3cd;
      color: #856404;
    }

    .badge-closed {
      background: #f8d7da;
      color: #721c24;
    }
  `]
})
export class AccountsComponent implements OnInit {
  accounts: Account[] = [];
  loading = false;
  creating = false;
  showCreateForm = false;
  createForm: FormGroup;
  successMessage = '';
  errorMessage = '';

  constructor(private accountService: AccountService, private fb: FormBuilder) {
    this.createForm = this.fb.group({
      accountType: ['', Validators.required],
      initialDeposit: ['', [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void {
    this.loadAccounts();
  }

  loadAccounts(): void {
    this.loading = true;
    this.accountService.getMyAccounts().subscribe({
      next: (res) => {
        this.accounts = res;
        this.loading = false;
      },
      error: (err) => {
        console.error('Error loading accounts:', err);
        this.loading = false;
      }
    });
  }

  toggleCreateForm(): void {
    this.showCreateForm = !this.showCreateForm;
    if (!this.showCreateForm) {
      this.createForm.reset();
      this.successMessage = '';
      this.errorMessage = '';
    }
  }

  onSubmit(): void {
    if (!this.createForm.valid) return;

    this.creating = true;
    this.errorMessage = '';
    const request: CreateAccountRequest = this.createForm.value;

    this.accountService.createAccount(request).subscribe({
      next: (account) => {
        this.accounts.push(account);
        this.successMessage = `Account created successfully! Account Number: ${account.accountNumber}`;
        this.createForm.reset();
        
        setTimeout(() => {
          this.showCreateForm = false;
          this.successMessage = '';
        }, 3000);
        
        this.creating = false;
      },
      error: (err) => {
        console.error('Error creating account:', err);
        this.errorMessage = err.error?.message || err.error?.error || 'Failed to create account. Please try again.';
        this.creating = false;
      }
    });
  }
}
