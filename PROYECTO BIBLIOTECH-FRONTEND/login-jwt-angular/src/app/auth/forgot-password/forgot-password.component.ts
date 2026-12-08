import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']  // ✅ corrección aquí (styleUrls, no styleUrl)
})
export class ForgotPasswordComponent {

  form: FormGroup;
  mensaje: string = '';
  error: string = '';

  constructor(private fb: FormBuilder, private http: HttpClient) {
    this.form = this.fb.group({
      email: ['', [Validators.required, Validators.email, this.gmailValidator()]]
    });
  }

  // ✅ Validador personalizado para solo correos @gmail.com
  gmailValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const email = control.value;
      if (!email) return null;
      return email.endsWith('@gmail.com') ? null : { gmailOnly: true };
    };
  }

  // ✅ Enviar solicitud de recuperación
  onSubmit(): void {
    if (this.form.invalid) return;

    const body = { email: this.form.value.email };

    this.http.post('http://localhost:8087/api/auth/forgot-password', body, { responseType: 'text' }).subscribe({
      next: (res) => {
        this.mensaje = res;
        this.error = '';
      },
      error: () => {
        this.error = 'Ocurrió un error al intentar enviar el correo.';
        this.mensaje = '';
      }
    });
  }

  // ✅ Getter para usar en la plantilla de forma más legible
  get email() {
    return this.form.get('email');
  }
}