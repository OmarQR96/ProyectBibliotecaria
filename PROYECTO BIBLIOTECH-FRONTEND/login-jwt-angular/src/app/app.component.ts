import { Component } from '@angular/core';
import { AuthService } from './auth/auth.service';
import { Router, NavigationEnd  } from '@angular/router';
import Swal from 'sweetalert2';
import { filter } from 'rxjs/operators';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  isLoginPage = false;

  constructor(
    public authService: AuthService, 
    private router: Router
  ) {
    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.isLoginPage = event.urlAfterRedirects.includes('/login');
      });
  }

//Cerar sesion
logout(): void {
  Swal.fire({
    title: '¿Estás seguro de cerrar sesión?',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonText: 'Sí, cerrar sesión',
    cancelButtonText: 'Cancelar',
    confirmButtonColor: '#2e7d32',  // azul claro
    cancelButtonColor: '#c62828',   // rojo intenso
    background: 'rgba(0, 0, 0, 0.85)', // fondo oscuro semitransparente
    color: '#ffffff', // texto blanco
    customClass: {
      popup: 'custom-swal-popup',
      title: 'custom-swal-title',
      confirmButton: 'custom-swal-confirm',
      cancelButton: 'custom-swal-cancel'
    }
  }).then(result => {
    if (result.isConfirmed) {
      this.authService.logout();
      this.router.navigate(['/login']);
      Swal.fire({
        title: 'Sesión cerrada',
        text: 'Has cerrado sesión correctamente.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        background: '#e8f5e9',
        color: '#1b5e20',
        customClass: {
          popup: 'swal2-custom-popup'
        }
      });
    }
  });
}

}

