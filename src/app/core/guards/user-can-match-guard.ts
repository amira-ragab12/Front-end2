import { CanMatchFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const userCanMatchGuard: CanMatchFn = (route, segments) => {
  const _authService = inject(AuthService);
  const _router = inject(Router);

  if(_authService.isLoggedIn()){
    return true ;
  }
  return _router.navigate(['/login']);

};
