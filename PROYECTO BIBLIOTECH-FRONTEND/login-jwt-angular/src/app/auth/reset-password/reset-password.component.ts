import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';


@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.scss'
})
export class ResetPasswordComponent implements OnInit {

  form: FormGroup;
  token: string = '';
  mensaje: string = '';
  error: string = '';
  isLoading: boolean = false;

  verPassword = false;
  verConfirmPassword = false;

  constructor(
    private route: ActivatedRoute,
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {
    this.form = this.fb.group({
      nuevaContrasena: ['', [
        Validators.required,
        Validators.minLength(6),
        Validators.pattern(/^(?=.*[A-Z])(?=.*\d).{6,}$/)
      ]],
      confirmarContrasena: ['', Validators.required]
    }, {
      validators: this.passwordsCoinciden()
    });
  }

  ngOnInit(): void {
    this.token = this.route.snapshot.paramMap.get('token') || '';
  }

  togglePassword(): void {
    this.verPassword = !this.verPassword;
  }

  toggleConfirmPassword(): void {
    this.verConfirmPassword = !this.verConfirmPassword;
  }

  passwordsCoinciden() {
    return (group: FormGroup) => {
      const pass = group.get('nuevaContrasena')?.value;
      const confirm = group.get('confirmarContrasena')?.value;
      if (pass !== confirm) {
        group.get('confirmarContrasena')?.setErrors({ noMatch: true });
      } else {
        const errors = group.get('confirmarContrasena')?.errors;
        if (errors) {
          delete errors['noMatch'];
          if (Object.keys(errors).length === 0) {
            group.get('confirmarContrasena')?.setErrors(null);
          } else {
            group.get('confirmarContrasena')?.setErrors(errors);
          }
        }
      }
    };
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.isLoading = true;

    const body = {
      token: this.token,
      nuevaContrasena: this.form.value.nuevaContrasena
    };

    this.http.post('http://localhost:8087/api/auth/reset-password', body, { responseType: 'text' }).subscribe({
      next: (res: string) => {
        this.mensaje = res;
        this.error = '';
        this.isLoading = false;
        setTimeout(() => this.router.navigate(['/login']), 2500);
      },
      error: (err) => {
        this.error = err.error || 'Error al restablecer la contraseña.';
        this.mensaje = '';
        this.isLoading = false;
      }
    });
  }


}
