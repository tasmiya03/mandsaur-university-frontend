import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-forgot-password',
  imports: [RouterLink,CommonModule,ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
   styleUrls: ['../auth.shared.css','./forgot-password.component.css'] 
})
export class ForgotPasswordComponent {
  private fb = inject(FormBuilder);

  submitted = false;
  message = '';

  form = this.fb.nonNullable.group({
    login: ['', Validators.required]
  });

  invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || this.submitted);
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: yahan apni reset-password API call lagao
    this.message = 'If this account exists, a password reset link has been sent to your email.';
  }
}
