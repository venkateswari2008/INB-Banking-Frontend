import { Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { LoginComponent } from './features/login/login.component';
import { DashboardComponent } from './features/dashboard/dashboard.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', loadComponent: () => import('./features/register/register.component').then(m => m.RegisterComponent) },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [AuthGuard]
  },
  // Feature routes protected by AuthGuard
  { path: 'accounts', canActivate: [AuthGuard], loadComponent: () => import('./features/accounts/accounts.component').then(m => m.AccountsComponent) },
  { path: 'transactions', canActivate: [AuthGuard], loadComponent: () => import('./features/transactions/transactions.component').then(m => m.TransactionsComponent) },
  { path: 'transfers', canActivate: [AuthGuard], loadComponent: () => import('./features/transfers/transfers.component').then(m => m.TransfersComponent) },
  { path: 'bill-payments', canActivate: [AuthGuard], loadComponent: () => import('./features/bill-payments/bill-payments.component').then(m => m.BillPaymentsComponent) },
  { path: 'cheques', canActivate: [AuthGuard], loadComponent: () => import('./features/cheques/cheques.component').then(m => m.ChequesComponent) },
  { path: '**', redirectTo: '/login' }
];
