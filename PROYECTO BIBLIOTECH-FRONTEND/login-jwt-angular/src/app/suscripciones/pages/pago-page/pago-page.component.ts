import { Component } from '@angular/core';
import { MetodoPago } from '../../models/metodo-pago.enum';
import { PagoService } from '../../services/pago.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pago-page',
  templateUrl: './pago-page.component.html',
  styleUrl: './pago-page.component.scss'
})
export class PagoPageComponent {

  MetodoPago = MetodoPago;
  metodoSeleccionado!: MetodoPago;

  request: any = {};

  constructor(
    private pagoService: PagoService,
    private router: Router
  ) {}

  pagar() {
    this.request.metodoPago = this.metodoSeleccionado;

    this.pagoService.pagar(this.request).subscribe({
      next: (res) => {
        if (res.exito) {
          alert("Pago exitoso");
          this.router.navigate(['/libros']);
        } else {
          alert("Pago rechazado");
        }
      },
      error: () => alert("Error en el pago")
    });
  }
}
