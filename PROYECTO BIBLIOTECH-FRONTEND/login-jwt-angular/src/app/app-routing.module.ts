import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PerfilComponent } from './usuario/perfil/perfil.component';
import { AuthGuard } from './auth/auth.guard';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component'; 
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { LayoutComponent } from './layout/layout.component';
//import { LibrosComponent } from './libros/libros/libros.component';
import { CrearLibrarianComponent } from './admin/crear-librarian/crear-librarian.component';
import { UsuariosComponent } from './admin/usuarios/usuarios.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { adminGuard } from './admin/admin.guard';



const routes: Routes = [
  // RUTAS PÚBLICAS
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'reset-password/:token', component: ResetPasswordComponent },
  { path: 'forgot-password', component: ForgotPasswordComponent },
  

  // RUTAS PRIVADAS -- protegidas dentro del layout
   {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: 'perfil', component: PerfilComponent },
      
      {
  path: 'admin',
  canActivate: [adminGuard], //  PROTECCIÓN ADMIN
  children: [
    { path: 'dashboard', component: DashboardComponent },
    { path: 'usuarios', component: UsuariosComponent },
    { path: 'crear-librarian', component: CrearLibrarianComponent }
  ]
},

{
    path: 'categorias',
    loadChildren: () =>
      import('./categoria/categoria.module')
        .then(m => m.CategoriaModule)
  },

      {
  path: 'libros',
  loadChildren: () =>
    import('./libros/libros.module')
      .then(m => m.LibrosModule)
},
{
  path: 'suscripciones',
  loadChildren: () =>
    import('./suscripciones/suscripciones.module')
      .then(m => m.SuscripcionesModule)
}
    ]
  },

  { path: '**', redirectTo: 'login', }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
