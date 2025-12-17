// src/app/guards/auth.guard.ts
import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router, RouterStateSnapshot } from '@angular/router';
import { UserserviceService } from '../services/userservice.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {

  constructor(
    private userService: UserserviceService,
    private router: Router
  ) {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const expectedRoles = route.data['roles'] as string[] | undefined;

    const role = this.userService.getUserRole();
    const isLoggedIn = this.userService.isLoggedIn();

    if (!isLoggedIn || !role) {
      this.router.navigate(['/login']);
      return false;
    }

    if (expectedRoles && !expectedRoles.includes(role)) {
      // redirect back to correct dashboard
      if (role === 'USER')  this.router.navigate(['/user-dashboard']);
      if (role === 'AGENT') this.router.navigate(['/agent-dashboard']);
      if (role === 'ADMIN') this.router.navigate(['/admin-dashboard']);
      return false;
    }

    return true;
  }
}
