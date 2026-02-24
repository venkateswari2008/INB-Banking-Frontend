import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Account, CreateAccountRequest, AccountStatement } from '../models/account.model';

@Injectable({
  providedIn: 'root'
})
export class AccountService {
  private apiUrl = 'http://localhost:5000/api/Accounts';

  constructor(private http: HttpClient) { }

  getMyAccounts(): Observable<Account[]> {
    return this.http.get<Account[]>(this.apiUrl);
  }

  getAccountById(id: number): Observable<Account> {
    return this.http.get<Account>(`${this.apiUrl}/${id}`);
  }

  getMiniStatement(accountId: number): Observable<AccountStatement> {
    return this.http.get<AccountStatement>(`${this.apiUrl}/${accountId}/mini-statement`);
  }

  getDetailedStatement(accountId: number, fromDate: Date, toDate: Date): Observable<AccountStatement> {
    const params = {
      fromDate: fromDate.toISOString(),
      toDate: toDate.toISOString()
    };
    return this.http.get<AccountStatement>(`${this.apiUrl}/${accountId}/statement`, { params });
  }

  createAccount(request: CreateAccountRequest): Observable<Account> {
    return this.http.post<Account>(this.apiUrl, request);
  }
}
