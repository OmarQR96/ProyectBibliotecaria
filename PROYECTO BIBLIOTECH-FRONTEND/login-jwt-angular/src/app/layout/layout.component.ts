import { Component, OnInit } from '@angular/core';
import { AuthService } from '../auth/auth.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent implements OnInit {
  usuario: any;

  constructor(private auth: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.auth.usuario$.subscribe(user => {
  this.usuario = user;
});
  }

  logout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }

}
