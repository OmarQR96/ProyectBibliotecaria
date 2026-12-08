import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-suscripcion-page',
  templateUrl: './suscripcion-page.component.html',
  styleUrl: './suscripcion-page.component.scss'
})
export class SuscripcionPageComponent {
  
  constructor(private router: Router) {}

  irAPago() {
    this.router.navigate(['/suscripciones/pago']);
  }
}
