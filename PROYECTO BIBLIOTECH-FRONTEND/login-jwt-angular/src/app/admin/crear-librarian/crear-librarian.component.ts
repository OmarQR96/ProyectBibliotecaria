import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AdminService } from '../admin.service';

@Component({
  selector: 'app-crear-librarian',
  templateUrl: './crear-librarian.component.html',
  styleUrl: './crear-librarian.component.scss'
})
export class CrearLibrarianComponent {
  form: FormGroup;
  mensaje = '';

  constructor(private fb: FormBuilder, private adminService: AdminService) {
    this.form = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  crear() {
    if (this.form.invalid) return;

    console.log('Datos enviados:', this.form.value);

    // Aquí iría el servicio HTTP
    this.mensaje = 'Librarian creado correctamente';
    this.form.reset();

    this.adminService.crearLibrarian(this.form.value)
      .subscribe(() => {
        this.mensaje = 'Librarian creado correctamente';
        this.form.reset();
      });
  }

}
