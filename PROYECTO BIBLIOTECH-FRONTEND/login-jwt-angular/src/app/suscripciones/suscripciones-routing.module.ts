import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SuscripcionPageComponent } from './pages/suscripcion-page/suscripcion-page.component';
import { PagoPageComponent } from './pages/pago-page/pago-page.component';

const routes: Routes = [
  { path: '', component: SuscripcionPageComponent },
  { path: 'pago', component: PagoPageComponent }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class SuscripcionesRoutingModule { }
