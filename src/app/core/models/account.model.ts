// Account Models
import { Transaction } from './transaction.model';

export interface Account {
  accountId: number;
  accountNumber: string;
  accountType: string; // Savings, Current
  balance: number;
  interestRate: number;
  overdraftLimit: number;
  dailyWithdrawalLimit: number;
  status: string; // Active, Inactive, Closed
}

export interface CreateAccountRequest {
  accountType: string;
  initialDeposit: number;
}

export interface AccountStatement {
  accountId: number;
  accountNumber: string;
  statementDate: Date;
  openingBalance: number;
  closingBalance: number;
  transactions: Transaction[];
}
