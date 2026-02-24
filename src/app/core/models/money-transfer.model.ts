// Money Transfer Models
export interface MoneyTransfer {
  transferId: number;
  fromAccountNumber: string;
  toAccountNumber: string;
  amount: number;
  purpose: string;
  transferStatus: string;
  referenceNumber: string;
  transferDate: Date;
}

export interface CreateMoneyTransferRequest {
  fromAccountId: number;
  toAccountNumber: string;
  amount: number;
  purpose: string;
}
