import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CategoriaRoutingModule } from './categoria-routing.module';
import { CategoriaListComponent } from './categoria-list/categoria-list.component';



@NgModule({
  declarations: [
    CategoriaListComponent
  ],
  imports: [
    CommonModule,
    FormsModule,
    CategoriaRoutingModule
  ]
})
export class CategoriaModule { }
