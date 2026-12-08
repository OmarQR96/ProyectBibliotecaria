import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LibroListComponent } from '../libros/libro-list/libro-list.component';
import { adminGuard } from '../admin/admin.guard';

const routes: Routes = [
  {
    path: '',
    component: LibroListComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LibrosRoutingModule { }
