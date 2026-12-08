import { EstadoPago } from "./estado-pago.enum";


export interface PagoResponse {
    
  exito: boolean;
  mensaje: string;
  codigoOperacion?: string;
  fechaVencimiento?: string;
  monto?: number;
  estado: EstadoPago;
    
}
