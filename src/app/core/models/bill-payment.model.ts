// Bill Payment Models
export interface BillPayment {
  billPaymentId: number;
  billType: string;
  billProvider: string;
  amount: number;
  paymentStatus: string;
  paymentDate: Date;
  referenceNumber: string;
}

export interface CreateBillPaymentRequest {
  accountId: number;
  billType: string;
  billProvider: string;
  amount: number;
  scheduledDate?: Date;
}
