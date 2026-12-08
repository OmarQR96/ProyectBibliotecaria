import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';


function gmailValidator(control: any): { [key: string]: boolean } | null {
  const value = control.value;
  if (value && !value.endsWith('@gmail.com')) {
    return { gmail: true };
  }
  return null;

  
}


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
  
})
export class LoginComponent {
   form: FormGroup;
  error: string = '';
  showPassword = false;

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router
  ) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email, gmailValidator]],
      password: ['', Validators.required]
    });
  }

  togglePassword(): void {
  this.showPassword = !this.showPassword;
}

  onSubmit(): void {
  if (this.form.invalid) return;

  this.auth.login(this.form.value).subscribe({
    next: (res) => {
      this.auth.setToken(res.token);

      // 🔥 Obtener usuario actual
      this.auth.cargarUsuarioActual().subscribe({
        next: (usuario) => {
          const role = usuario.role;

          if (role === 'ADMIN') {
            this.router.navigate(['/admin/dashboard']);
          } else if (role === 'LIBRARIAN') {
            this.router.navigate(['/libros']);
          } else {
            this.router.navigate(['/libros']);
          }
        }
      });
    },
    error: () => {
      this.error = 'Credenciales inválidas.';
      this.form.get('password')?.reset();
    }
  });
}

}
