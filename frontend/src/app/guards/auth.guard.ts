import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('token');
  const router = new Router();

  // Si no hay token, no deja pasar
  if (!token) {
    alert('Debes iniciar sesión primero');
    router.navigate(['/login']);
    return false;
  }

  // Si hay token, permite el acceso
  return true;
};
