import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private readonly API = 'http://localhost:8087/api/auth';
   private loggedIn = new BehaviorSubject<boolean>(false);
   private usuarioActual = new BehaviorSubject<any>(null);
   usuario$ = this.usuarioActual.asObservable();
   
   

  constructor(private http: HttpClient) {
    // Este bloque asegura que loggedIn se inicialice correctamente en el navegador
    if (typeof window !== 'undefined') {
      const tokenExists = !!localStorage.getItem('token');
      this.loggedIn.next(tokenExists);
      
    }
  }

  

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.API}/login`, credentials);
  }

  register(data: any): Observable<any> {
    return this.http.post(`${this.API}/register`, data);
  }

  /* mm*/
  cargarUsuarioActual(): Observable<any> {
  return this.http.get('http://localhost:8087/api/usuarios/me')
    .pipe(
      tap(usuario => this.usuarioActual.next(usuario))
    );
  }

  setUsuario(usuario: any) {
  this.usuarioActual.next(usuario);
 }

getUsuarioActual() {
  return this.usuarioActual.value;
}

tieneRol(rol: string): boolean {
  const usuario = this.usuarioActual.value;

  if (!usuario || !usuario.role) {
    return false;
  }

  return usuario.role === rol;
}
  /* mm*/

  logout(): void  {
     if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    this.loggedIn.next(false);
  }
  }

  isLoggedIn(): boolean {
    return this.loggedIn.value;
  }

  setToken(token: string): void {
    if (typeof window !== 'undefined') {
    localStorage.setItem('token', token);
    this.loggedIn.next(true);
  }
  }

  getToken(): string | null {
    return typeof window !== 'undefined' ? localStorage.getItem('token') : null;
  }



  private hasToken(): boolean {
    return typeof window !== 'undefined' && !!localStorage.getItem('token');
  }


}
