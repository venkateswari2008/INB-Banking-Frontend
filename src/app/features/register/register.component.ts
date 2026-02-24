import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { RegisterRequest } from '../../core/models/auth.model';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="register-container">
      <div class="register-card">
        <h2>Create your account</h2>
        
        <div *ngIf="successMessage" class="alert alert-success">
          <strong>Success!</strong> {{ successMessage }}
          <p style="margin-top: 0.5rem;">Redirecting to login in <span [textContent]="redirectCountdown"></span> seconds...</p>
        </div>

        <form [formGroup]="form" (ngSubmit)="onSubmit()" *ngIf="!successMessage">
          <div class="grid">
            <label>
              <span>Username <span class="required">*</span></span>
              <input formControlName="username" />
            </label>
            <label>
              <span>Email <span class="required">*</span></span>
              <input type="email" formControlName="email" />
            </label>
            <label>
              <span>Password <span class="required">*</span></span>
              <input type="password" formControlName="password" />
            </label>
            <label>
              <span>Full name <span class="required">*</span></span>
              <input formControlName="fullName" />
            </label>
            <label>
              <span>Phone</span>
              <input formControlName="phoneNumber" />
            </label>
            <label>
              <span>Address</span>
              <input formControlName="address" />
            </label>
            <label>
              <span>City</span>
              <input formControlName="city" />
            </label>
            <label>
              <span>State</span>
              <input formControlName="state" />
            </label>
            <label>
              <span>PIN Code</span>
              <input formControlName="pinCode" />
            </label>
            <label>
              <span>PAN</span>
              <input formControlName="pan" />
            </label>
            <label>
              <span>Aadhar</span>
              <input formControlName="aadhar" />
            </label>
            <label>
              <span>Date of Birth</span>
              <input type="date" formControlName="dateOfBirth" />
            </label>
            <label>
              <span>Gender</span>
              <input formControlName="gender" />
            </label>
            <label>
              <span>Nationality</span>
              <input formControlName="nationality" />
            </label>
            <label>
              <span>Occupation</span>
              <input formControlName="occupationType" />
            </label>
            <label>
              <span>Income Category</span>
              <input formControlName="incomeCategory" />
            </label>
          </div>

          <div *ngIf="error" class="alert alert-error">{{ error }}</div>
          <button type="submit" [disabled]="loading || form.invalid" class="btn">
            <span *ngIf="loading">Registering...</span>
            <span *ngIf="!loading">Register</span>
          </button>
          <button type="button" class="btn secondary" (click)="goToLogin()">Back to login</button>
        </form>
      </div>
    </div>
  `,
  styles: [`
    .register-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; background: #f5f5f5; }
    .register-card { background: #fff; padding: 1.5rem; border-radius: 8px; width: 100%; max-width: 900px; box-shadow: 0 2px 12px rgba(0,0,0,.08); }
    h2 { margin: 0 0 1rem; }
    form { display: grid; gap: 1rem; }
    .grid { display: grid; grid-template-columns: repeat(2, minmax(0,1fr)); gap: .75rem 1rem; }
    label { display: grid; gap: .25rem; font-size: .9rem; }
    label span { font-weight: 500; color: #333; }
    .required { color: #dc3545; font-weight: bold; }
    input { padding: .6rem .7rem; border: 1px solid #ddd; border-radius: 6px; font-size: .95rem; }
    input:focus { outline: none; border-color: #667eea; box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1); }
    .btn { padding: .6rem 1rem; border: 0; border-radius: 6px; background: #667eea; color: #fff; cursor: pointer; font-weight: 500; }
    .btn:hover:not(:disabled) { background: #5568d3; }
    .btn:disabled { opacity: 0.6; cursor: not-allowed; }
    .btn.secondary { background: #e0e0e0; color: #333; margin-left: .5rem; }
    .btn.secondary:hover { background: #d0d0d0; }
    .alert { padding: 1rem; border-radius: 6px; margin-bottom: 1rem; }
    .alert-error { background: #f8d7da; color: #721c24; border: 1px solid #f5c6cb; }
    .alert-success { background: #d4edda; color: #155724; border: 1px solid #c3e6cb; }
    .alert-success strong { display: block; font-size: 1rem; }
    @media (max-width: 720px){ .grid { grid-template-columns: 1fr; } }
  `]
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  error = '';
  successMessage = '';
  redirectCountdown = 5;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    // Prepopulate optional fields to satisfy backend required structure
    this.form = this.fb.group({
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      fullName: ['', Validators.required],
      phoneNumber: [''],
      address: [''],
      city: [''],
      state: [''],
      pinCode: [''],
      pan: [''],
      aadhar: [''],
      dateOfBirth: ['1990-01-01'],
      gender: [''],
      nationality: [''],
      occupationType: [''],
      incomeCategory: ['']
    });
  }

  onSubmit() {
    if (this.form.invalid) return;

    this.loading = true;
    this.error = '';
    const payload: RegisterRequest = {
      ...this.form.value,
      // Ensure dateOfBirth is a Date instance
      dateOfBirth: new Date(this.form.value.dateOfBirth)
    } as RegisterRequest;

    this.auth.register(payload).subscribe({
      next: (res) => {
        if (res.success) {
          this.successMessage = 'Registration successful! You can now login with your credentials.';
          this.startCountdown();
        } else {
          this.error = res.message || 'Registration failed';
          this.loading = false;
        }
      },
      error: (err) => {
        this.error = err?.error?.message || err.message || 'Registration failed';
        this.loading = false;
      },
      complete: () => this.loading = false
    });
  }

  private startCountdown() {
    this.redirectCountdown = 5;
    const timer = setInterval(() => {
      this.redirectCountdown--;
      if (this.redirectCountdown <= 0) {
        clearInterval(timer);
        this.router.navigate(['/login']);
      }
    }, 1000);
  }

  goToLogin() {
    this.router.navigate(['/login']);
  }
}
