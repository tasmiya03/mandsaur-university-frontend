 import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import {
  AbstractControl, FormBuilder, ReactiveFormsModule, ValidationErrors, Validators
} from '@angular/forms';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls: ['../auth.shared.css', './register.component.css']
})
export class RegisterComponent {
  private fb = inject(FormBuilder);

  showPassword = false;
  submitted = false;

  // form se pehle likhna zaroori hai
  private passwordsMatch = (g: AbstractControl): ValidationErrors | null =>
    g.get('password')?.value === g.get('confirm')?.value ? null : { mismatch: true };

  form = this.fb.nonNullable.group(
    {
      email:    ['', [Validators.required, Validators.email]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirm:  ['', Validators.required]
    },
    { validators: this.passwordsMatch }
  );

  invalid(name: string): boolean {
    const c = this.form.get(name);
    return !!c && c.invalid && (c.touched || this.submitted);
  }

  get confirmInvalid(): boolean {
    const c = this.form.get('confirm');
    return this.invalid('confirm') ||
      (this.form.hasError('mismatch') && !!c && (c.touched || this.submitted));
  }

  submit(): void {
    this.submitted = true;
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    // TODO: yahan apni register API call lagao
    console.log(this.form.getRawValue());
  }
}
