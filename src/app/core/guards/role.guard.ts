import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

export const roleGuard: CanActivateFn = (route) => {
  const auth = inject(AuthService);
  const router = inject(Router);

  const requiredRoles = route.data?.['roles'] as string[];

  if (!requiredRoles) return true;

  const userRole = auth.getRole();

  if (requiredRoles.includes(userRole!)) {
    return true;
  }

  return router.createUrlTree(['/dashboard']);
};