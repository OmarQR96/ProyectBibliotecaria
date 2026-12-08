import { MetodoPago } from "./metodo-pago.enum";

export interface PagoRequest {
    
  metodoPago: MetodoPago;

  // BCP
  numeroTarjeta?: string;
  titular?: string;
  fechaExp?: string;
  cvv?: string;

  // Yape
  celular?: string;
  codigo?: string;
}
