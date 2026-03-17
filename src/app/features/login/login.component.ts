import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  standalone: true,
  imports: [
    CommonModule, // ✅ Required for *ngIf
    ReactiveFormsModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule,
    MatCheckboxModule,
    MatFormFieldModule
  ],
  template: `
    <div class="login-container">
      <mat-card>
        <h2>Login</h2>

        <form [formGroup]="form" (ngSubmit)="submit()">

          <mat-form-field appearance="outline">
            <mat-label>Email</mat-label>
            <input matInput formControlName="email" />
          </mat-form-field>

          <mat-form-field appearance="outline">
            <mat-label>Password</mat-label>
            <input matInput type="password" formControlName="password" />
          </mat-form-field>

          <mat-checkbox formControlName="remember">
            Remember Me
          </mat-checkbox>

          <button mat-raised-button color="primary" type="submit">
            Login
          </button>

          <p class="error" *ngIf="error">
            {{ error }}
          </p>

        </form>
      </mat-card>
    </div>
  `,
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {

  error = '';

  form; // ✅ Declare first (fixes TS2729)

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    // ✅ Initialize inside constructor (correct pattern)
    this.form = this.fb.group({
      email: ['', [Validators.required]],
      password: ['', Validators.required],
      remember: [false]
    });
  }

  submit() {
    if (this.form.invalid) return;

    const { email, password, remember } = this.form.value;

    this.auth.login(email!, password!, remember!)
      .subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: () => this.error = 'Invalid credentials'
      });
  }
}