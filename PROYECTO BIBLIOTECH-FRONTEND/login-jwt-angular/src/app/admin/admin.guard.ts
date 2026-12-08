import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../auth/auth.service';


export const adminGuard: CanActivateFn = (route, state) => {

  const auth = inject(AuthService);
  const router = inject(Router);

  const usuario = auth.getUsuarioActual(); // debe existir en tu AuthService

  if (usuario && (usuario.role === 'ADMIN' || usuario.role === 'LIBRARIAN')) {
    return true;
  }

  router.navigate(['/libros']);
  return false;
};
