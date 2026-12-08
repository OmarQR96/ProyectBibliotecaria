import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { PagoRequest } from '../models/pago-request.model';
import { PagoResponse } from '../models/pago-response.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class PagoService {

  private apiUrl = 'http://localhost:8087/api/pagos';

  constructor(private http: HttpClient) {}

  pagar(request: PagoRequest): Observable<PagoResponse> {
    return this.http.post<PagoResponse>(this.apiUrl, request);
  }

  descargarComprobante(id: number): Observable<Blob> {
    return this.http.get(`${this.apiUrl}/${id}/comprobante`, {
      responseType: 'blob'
    });
  }
}
