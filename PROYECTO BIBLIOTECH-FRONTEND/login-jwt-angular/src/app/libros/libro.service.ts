import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Libro } from './libro.model';

@Injectable({
  providedIn: 'root'
})
export class LibroService {

  private readonly API = 'http://localhost:8087/api/libros';

  constructor(private http: HttpClient) {}

  listar(): Observable<Libro[]> {
    return this.http.get<Libro[]>(this.API);
  }

  obtener(id: number): Observable<Libro> {
    return this.http.get<Libro>(`${this.API}/${id}`);
  }

  buscar(titulo: string): Observable<Libro[]> {
    const params = new HttpParams().set('titulo', titulo);
    return this.http.get<Libro[]>(`${this.API}/buscar`, { params });
  }

  crear(libro: Libro): Observable<Libro> {
    return this.http.post<Libro>(this.API, libro);
  }

  actualizar(id: number, libro: Libro): Observable<Libro> {
    return this.http.put<Libro>(`${this.API}/${id}`, libro);
  }

  eliminar(id: number): Observable<string> {
    return this.http.delete(`${this.API}/${id}`, { responseType: 'text' });
  }

  leerLibro(id: number): Observable<string> {
    return this.http.get(`${this.API}/${id}/leer`, { responseType: 'text' });
  }

  crearMultipart(formData: FormData) {
  return this.http.post<any>(this.API, formData);
}

actualizarMultipart(id: number, formData: FormData) {
  return this.http.put<any>(`${this.API}/${id}`, formData);
}
}
