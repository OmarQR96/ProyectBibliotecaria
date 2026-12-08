import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoriaListComponent } from '../categoria/categoria-list/categoria-list.component';
import { adminGuard } from '../admin/admin.guard';
const routes: Routes = [
  {
    path: '',
    component: CategoriaListComponent,
    canActivate: [adminGuard]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoriaRoutingModule { }
