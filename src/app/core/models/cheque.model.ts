// Cheque Models
export interface ChequeDeposit {
  chequId: number;
  chequeNumber: string;
  bankName: string;
  drawerName: string;
  amount: number;
  chequeDate: Date;
  status: string;
  clearanceDate: Date;
}

export interface SubmitChequeRequest {
  accountId: number;
  chequeNumber: string;
  bankName: string;
  drawerName: string;
  amount: number;
  chequeDate: Date;
}

export interface UpdateChequeStatusRequest {
  chequId: number;
  status: string;
  remarks: string;
}
