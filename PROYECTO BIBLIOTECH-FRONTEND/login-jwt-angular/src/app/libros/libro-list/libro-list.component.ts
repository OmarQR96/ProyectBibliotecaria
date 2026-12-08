import { Component, OnInit  } from '@angular/core';
import { LibroService } from '../../libros/libro.service';
import { Libro } from '../../libros/libro.model';
import { CategoriaService } from '../../categoria/categoria.service';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-libro-list',
  templateUrl: './libro-list.component.html',
  styleUrl: './libro-list.component.scss'
})
export class LibroListComponent implements OnInit {

  libros: Libro[] = [];
  
  categorias: any[] = [];
  nuevoLibro: Libro = this.resetLibro();
  editando = false;
  libroEditId?: number;
  busqueda = '';

  

  mostrarModal = false;
  portadaFile?: File;
  archivoFile?: File;

onFileChange(event: any, tipo: 'portada' | 'archivo') {
  const file = event.target.files[0];

  if (!file) return;

  if (tipo === 'portada') {
    this.portadaFile = file;
  } else {
    this.archivoFile = file;
  }
}

  constructor(
    private libroService: LibroService,
    private categoriaService: CategoriaService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarLibros();
    this.cargarCategorias();
  }

  resetLibro(): Libro {
    return {
      titulo: '',
      autor: '',
      descripcion: '',
      tipo: 'GRATUITO',
      portadaUrl: '',
      archivoUrl: '',
      categoria: { id: 0 }
    };
  }

  cargarLibros() {
    this.libroService.listar().subscribe(data => this.libros = data);
  }

  cargarCategorias() {
    this.categoriaService.listar().subscribe(data => this.categorias = data);
  }

  buscar() {
    if (!this.busqueda) {
      this.cargarLibros();
      return;
    }

    this.libroService.buscar(this.busqueda)
      .subscribe(data => this.libros = data);
  }

  guardar() {

  const formData = new FormData();
  formData.append('titulo', this.nuevoLibro.titulo ?? '');
  formData.append('autor', this.nuevoLibro.autor ?? '');
  formData.append('descripcion', this.nuevoLibro.descripcion ?? '');
  formData.append('tipo', this.nuevoLibro.tipo ?? '');
  formData.append(
  'categoriaId',
  this.nuevoLibro.categoria?.id?.toString() ?? '0'
);
  if (this.portadaFile) {
    formData.append('portada', this.portadaFile);
  }

  if (this.archivoFile) {
    formData.append('archivo', this.archivoFile);
  }

  if (this.editando && this.libroEditId) {

    this.libroService.actualizar(this.libroEditId, this.nuevoLibro)
      .subscribe(() => {
        this.cancelar();
        this.cargarLibros();
      });

  } else {

    this.libroService.crearMultipart(formData)
      .subscribe({
  next: () => {
    console.log("Guardado correctamente");
    this.cancelar();
    this.cargarLibros();
  },
  error: err => {
    console.error("Error al guardar:", err);
    alert("Error al guardar");
  }
});
  }
}

  editar(libro: Libro) {
    this.nuevoLibro = JSON.parse(JSON.stringify(libro));
    this.libroEditId = libro.id;
    this.editando = true;
    this.mostrarModal = true; // 👈 IMPORTANTE
  }

  eliminar(id?: number) {
    if (!id) return;

    this.libroService.eliminar(id)
      .subscribe(() => this.cargarLibros());
  }

  leer(libro: Libro) {
  this.libroService.leerLibro(libro.id!)
    .subscribe({
      next: (url) => window.open('http://localhost:8087' + url, '_blank'),
      error: (err) => alert(err.error)
    });
}

  cancelar() {
    this.editando = false;
    this.libroEditId = undefined;
    this.nuevoLibro = this.resetLibro();
    this.cerrarModal();
  }

  puedeEditar(): boolean {
    return this.authService.tieneRol('ADMIN') ||
           this.authService.tieneRol('LIBRARIAN');
  }

  abrirModal() {
  this.editando = false;
  this.libroEditId = undefined;
  this.nuevoLibro = this.resetLibro();
  this.mostrarModal = true;
}

cerrarModal() {
  this.mostrarModal = false;
}
  
}
