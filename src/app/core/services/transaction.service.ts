import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Transaction, DepositRequest, WithdrawalRequest } from '../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {
  private apiUrl = 'http://localhost:5000/api/Transactions';

  constructor(private http: HttpClient) { }

  getTransactions(accountId: number): Observable<Transaction[]> {
    return this.http.get<Transaction[]>(`${this.apiUrl}/${accountId}`);
  }

  deposit(request: DepositRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/deposit`, request);
  }

  withdraw(request: WithdrawalRequest): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/withdraw`, request);
  }

  getTransactionById(transactionId: number): Observable<Transaction> {
    return this.http.get<Transaction>(`${this.apiUrl}/by-id/${transactionId}`);
  }
}
