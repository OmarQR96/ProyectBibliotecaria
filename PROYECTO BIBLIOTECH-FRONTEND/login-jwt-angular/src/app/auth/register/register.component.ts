import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import {
AbstractControl,
ValidationErrors,
ValidatorFn
} from '@angular/forms';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {

  form: FormGroup;
  error: string = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email, this.gmailValidator()]],
      password: ['', [Validators.required, Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{6,}$/)]]
    });
  }

  gmailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const email = control.value;
      if (!email) return null;
      return email.endsWith('@gmail.com') ? null : { gmail: true };
    };
  }

  togglePassword(): void {
  this.showPassword = !this.showPassword;
}
  onSubmit(): void {
    if (this.form.invalid) return;

    this.auth.register(this.form.value).subscribe({
      next: (res) => {
        this.auth.setToken(res.token);
        this.router.navigate(['/login']);
      },
      error: () => {
        this.error = 'Correo o Contraseña ya registrado.';
      }
    });
  }
}
