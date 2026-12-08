import { Component, OnInit } from '@angular/core';
import { AdminService, Usuario } from '../admin.service';

@Component({
  selector: 'app-usuarios',
  templateUrl: './usuarios.component.html',
  styleUrl: './usuarios.component.scss'
})
export class UsuariosComponent implements OnInit{
  usuarios: Usuario[] = [];
  mostrarFormulario: boolean = false; // 👈 AGREGAR ESTO

  constructor(private adminService: AdminService) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios() {
    this.adminService.listarUsuarios().subscribe(data => {
      this.usuarios = data;
    });
  }

  cambiarRol(usuario: Usuario, nuevoRol: string) {
    this.adminService.cambiarRol(usuario.id, nuevoRol).subscribe(() => {
      usuario.role = nuevoRol;
    });
  }

  cambiarEstado(usuario: Usuario) {
    const nuevoEstado = usuario.estado === 'A' ? 'I' : 'A';
    this.adminService.cambiarEstado(usuario.id, nuevoEstado).subscribe(() => {
      usuario.estado = nuevoEstado;
    });
  }

}
