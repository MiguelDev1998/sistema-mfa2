import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const otpGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const usuarioId = localStorage.getItem('mfa_usuario');

  // Si no hay usuario guardado, significa que no hizo login
  if (!usuarioId) {
    alert('Primero debes iniciar sesión para verificar tu código.');
    router.navigate(['/login']);
    return false;
  }

  // Si existe, puede pasar
  return true;
};
