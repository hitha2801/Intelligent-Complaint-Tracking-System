import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route) => {

  const router = inject(Router);

  const userId = localStorage.getItem('userId');
  const userRole = localStorage.getItem('userRole');

  // ❌ Not logged in
  if (!userId || !userRole) {
    router.navigate(['/login']);
    return false;
  }

  // ✅ Role check
  const allowedRoles = route.data?.['roles'];

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    router.navigate(['/login']);
    return false;
  }

  // ✅ Access allowed
  return true;
};
