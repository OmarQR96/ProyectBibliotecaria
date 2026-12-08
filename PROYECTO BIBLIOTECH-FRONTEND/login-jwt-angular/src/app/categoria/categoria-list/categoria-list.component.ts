import { Component, OnInit  } from '@angular/core';
import { CategoriaService } from '../../categoria/categoria.service';
import { Categoria } from '../../categoria/categoria.model';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-categoria-list',
  templateUrl: './categoria-list.component.html',
  styleUrl: './categoria-list.component.scss'
})
export class CategoriaListComponent implements OnInit{
  categorias: Categoria[] = [];
  nuevaCategoria: Categoria = { nombre: '', descripcion: '' };
  editando: boolean = false;
  categoriaEditId?: number;
  mostrarModal = false;

  constructor(
    private categoriaService: CategoriaService,
    public authService: AuthService
  ) {}

  ngOnInit(): void {
    this.cargarCategorias();
  }

  cargarCategorias() {
    this.categoriaService.listar().subscribe(data => {
      this.categorias = data;
    });
  }

  guardar() {
    if (this.editando && this.categoriaEditId) {
      this.categoriaService.actualizar(this.categoriaEditId, this.nuevaCategoria)
        .subscribe(() => {
          this.resetFormulario();
          this.cargarCategorias();
          this.cerrarModal();
        });
    } else {
      this.categoriaService.crear(this.nuevaCategoria)
        .subscribe(() => {
          this.resetFormulario();
          this.cargarCategorias();
          this.cerrarModal();
        });
    }
  }

  editar(cat: Categoria) {
    this.nuevaCategoria = { ...cat };
    this.categoriaEditId = cat.id;
    this.editando = true;
    this.mostrarModal = true;
  }

  eliminar(id?: number) {
    if (!id) return;

    this.categoriaService.eliminar(id)
      .subscribe(() => this.cargarCategorias());
  }

  resetFormulario() {
    this.nuevaCategoria = { nombre: '', descripcion: '' };
    this.editando = false;
    this.categoriaEditId = undefined;
  }

  puedeEditar(): boolean {
    return this.authService.tieneRol('ADMIN') ||
           this.authService.tieneRol('LIBRARIAN');
  }

  abrirModal() {
  this.mostrarModal = true;
}

cerrarModal() {
  this.mostrarModal = false;
  this.resetFormulario();
}

}
