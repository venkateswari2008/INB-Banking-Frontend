// Transaction Models
export interface Transaction {
  transactionId: number;
  amount: number;
  transactionType: string;
  description: string;
  status: string;
  transactionDate: Date;
}

export interface DepositRequest {
  accountId: number;
  amount: number;
  description: string;
}

export interface WithdrawalRequest {
  accountId: number;
  amount: number;
  description: string;
}
