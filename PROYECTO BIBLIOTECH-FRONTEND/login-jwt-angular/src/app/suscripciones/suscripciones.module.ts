import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SuscripcionPageComponent } from './pages/suscripcion-page/suscripcion-page.component';
import { PagoPageComponent } from './pages/pago-page/pago-page.component';
import { ComprobantePageComponent } from './pages/comprobante-page/comprobante-page.component';
import { FormsModule } from '@angular/forms'; // 👈 IMPORTANTE
import { SuscripcionesRoutingModule } from './suscripciones-routing.module'; 


@NgModule({
  declarations: [
    SuscripcionPageComponent,
    PagoPageComponent,
    ComprobantePageComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    SuscripcionesRoutingModule
  ]
})
export class SuscripcionesModule { }
