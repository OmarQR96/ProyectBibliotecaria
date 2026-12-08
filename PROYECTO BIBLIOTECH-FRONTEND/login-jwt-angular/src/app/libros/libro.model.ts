export interface Libro {
  id?: number;
  titulo: string;
  autor: string;
  descripcion?: string;
  tipo: 'GRATUITO' | 'PREMIUM';
  portadaUrl?: string;
  archivoUrl?: string;
  categoria: {
    id: number;
    nombre?: string;
  };
  creadoPor?: any;
  fechaCreacion?: string;
  estado?: string;
}