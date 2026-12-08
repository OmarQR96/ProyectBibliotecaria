import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardResponse {
  totalUsuarios: number;
  usuariosActivos: number;
  usuariosInactivos: number;
  totalAdmins: number;
  totalLibrarians: number;
  totalReaders: number;
  totalSuscripciones: number;
  suscripcionesActivas: number;
  suscripcionesVencidas: number;
}

export interface Usuario {
  id: number;
  nombre: string;
  email: string;
  estado: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AdminService {

  private API = 'http://localhost:8087/api/admin';

  constructor(private http: HttpClient) {}

  // 📊 Dashboard
  obtenerDashboard(): Observable<DashboardResponse> {
    return this.http.get<DashboardResponse>(`${this.API}/dashboard`);
  }

  // 👥 Usuarios
  listarUsuarios(): Observable<Usuario[]> {
    return this.http.get<Usuario[]>(`${this.API}/usuarios`);
  }

  cambiarRol(id: number, role: string) {
    const params = new HttpParams().set('role', role);
    return this.http.put(`${this.API}/usuarios/${id}/rol`, {}, { params });
  }

  cambiarEstado(id: number, estado: string) {
    const params = new HttpParams().set('estado', estado);
    return this.http.put(`${this.API}/usuarios/${id}/estado`, {}, { params });
  }

  crearLibrarian(data: any) {
    return this.http.post(`${this.API}/crear-librarian`, data);
  }
}
