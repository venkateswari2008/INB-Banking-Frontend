import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BillPayment, CreateBillPaymentRequest } from '../models/bill-payment.model';

@Injectable({
  providedIn: 'root'
})
export class BillPaymentService {
  private apiUrl = 'http://localhost:5000/api/BillPayments';

  constructor(private http: HttpClient) { }

  getBillsByAccount(accountId: number): Observable<BillPayment[]> {
    return this.http.get<BillPayment[]>(`${this.apiUrl}/account/${accountId}`);
  }

  createBillPayment(request: CreateBillPaymentRequest): Observable<BillPayment> {
    return this.http.post<BillPayment>(this.apiUrl, request);
  }

  processBillPayment(billPaymentId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${billPaymentId}/process`, {});
  }

  getBillPaymentById(id: number): Observable<BillPayment> {
    return this.http.get<BillPayment>(`${this.apiUrl}/${id}`);
  }
}
