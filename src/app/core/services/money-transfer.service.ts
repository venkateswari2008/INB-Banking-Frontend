import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MoneyTransfer, CreateMoneyTransferRequest } from '../models/money-transfer.model';

@Injectable({
  providedIn: 'root'
})
export class MoneyTransferService {
  private apiUrl = 'http://localhost:5000/api/Transfers';

  constructor(private http: HttpClient) { }

  getTransfersByAccount(accountId: number): Observable<MoneyTransfer[]> {
    return this.http.get<MoneyTransfer[]>(`${this.apiUrl}/account/${accountId}`);
  }

  createTransfer(request: CreateMoneyTransferRequest): Observable<MoneyTransfer> {
    return this.http.post<MoneyTransfer>(this.apiUrl, request);
  }

  processTransfer(transferId: number): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/${transferId}/process`, {});
  }

  getTransferById(id: number): Observable<MoneyTransfer> {
    return this.http.get<MoneyTransfer>(`${this.apiUrl}/${id}`);
  }
}
