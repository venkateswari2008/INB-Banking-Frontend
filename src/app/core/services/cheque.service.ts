import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ChequeDeposit, SubmitChequeRequest, UpdateChequeStatusRequest } from '../models/cheque.model';

@Injectable({
  providedIn: 'root'
})
export class ChequeService {
  private apiUrl = 'http://localhost:5000/api/Cheques';

  constructor(private http: HttpClient) { }

  getChequesByAccount(accountId: number): Observable<ChequeDeposit[]> {
    return this.http.get<ChequeDeposit[]>(`${this.apiUrl}/account/${accountId}`);
  }

  submitCheque(request: SubmitChequeRequest): Observable<ChequeDeposit> {
    return this.http.post<ChequeDeposit>(`${this.apiUrl}/submit`, request);
  }

  updateChequeStatus(request: UpdateChequeStatusRequest): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/update-status`, request);
  }

  getChequeById(id: number): Observable<ChequeDeposit> {
    return this.http.get<ChequeDeposit>(`${this.apiUrl}/${id}`);
  }
}
