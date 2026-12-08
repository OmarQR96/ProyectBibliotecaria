import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { HTTP_INTERCEPTORS, HttpClientModule} from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { JwtInterceptor } from './auth/jwt.interceptor';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';


// app.module.ts
import { ForgotPasswordComponent } from './auth/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './auth/reset-password/reset-password.component';

import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { PerfilComponent } from './usuario/perfil/perfil.component';
import { LayoutComponent } from './layout/layout.component';
//import { LibrosComponent } from './libros/libros/libros.component';

import { CrearLibrarianComponent } from './admin/crear-librarian/crear-librarian.component';
import { UsuariosComponent } from './admin/usuarios/usuarios.component';
import { DashboardComponent } from './admin/dashboard/dashboard.component';
import { CategoriaModule } from './categoria/categoria.module';
//import { SuscripcionesComponent } from './suscripciones/suscripciones/suscripciones.component';
//import { authInterceptor } from './core/auth.interceptor';
import { SuscripcionInterceptor } from './suscripciones/suscripcion.interceptor';



@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    PerfilComponent,
    LayoutComponent,
    //LibrosComponent,
    CrearLibrarianComponent,
    UsuariosComponent,
    DashboardComponent,
    //SuscripcionesComponent
    
    
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule,
    ReactiveFormsModule,
    FormsModule,
    CategoriaModule
  ],
  providers: [
    provideClientHydration(),
  { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true },
  {
  provide: HTTP_INTERCEPTORS,
  useClass: SuscripcionInterceptor,
  multi: true
}
   ],
   

  bootstrap: [AppComponent]
})
export class AppModule { }
