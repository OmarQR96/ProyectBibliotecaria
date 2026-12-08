import { Component, OnInit  } from '@angular/core';
import { UsuarioService } from '../usuario.service';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent implements OnInit  {
  usuario: any;
  cargando: boolean = true;
  error: string = '';

  constructor(private usuarioService: UsuarioService,
              private authService: AuthService,
              private router: Router
  ) {}

  cerrarSesion(): void {
  this.authService.logout();
  this.router.navigate(['/login']);
}

  ngOnInit(): void {
    this.usuarioService.obtenerPerfil().subscribe({
      next: (res) => {
        this.usuario = res;
        this.cargando = false;
      },
      error: () => {
        this.error = 'No se pudo cargar el perfil del usuario.';
        this.cargando = false;
      }
    });
  }

}
