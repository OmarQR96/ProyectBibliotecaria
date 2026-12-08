import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';
import { UsuariosComponent } from './usuarios/usuarios.component';
import { CrearLibrarianComponent } from './crear-librarian/crear-librarian.component';



@NgModule({
  declarations: [
    DashboardComponent,
    UsuariosComponent,
    CrearLibrarianComponent
  ],
  imports: [
    CommonModule
  ]
})
export class AdminModule { }
