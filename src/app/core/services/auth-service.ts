import { Injectable, Injector } from '@angular/core';
import { ILoginData, ILoginRes, ITokenData } from '../models/auth.model';
import { environment } from '../../../environment/environment';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, tap } from 'rxjs';
import { jwtDecode } from 'jwt-decode';
import { Router } from '@angular/router';
import { CartService } from './cart.serviece';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  constructor(
    private _http: HttpClient,
    private _router: Router,
    private injector: Injector // used to avoid circular dependency with CartService
  ) {}

  private authData = new BehaviorSubject<ITokenData | null>(null);
  private tokenKey = 'token';
  private apiURL = environment.apiURL + 'auth';

  // ============= Public Methods =============

  login(data: ILoginData) {
    return this._http.post<ILoginRes>(this.apiURL + '/login', data).pipe(
      tap((res) => {
        this.stockToken(res.token);
        const decode = this.decodeToken(res.token);
        this.authData.next(decode);

        // After successful login, sync local cart with backend
        const cartService = this.injector.get(CartService);
        cartService.syncCart().subscribe();

        if (decode.role === 'admin') {
          this._router.navigate(['/dashboard']);
        } else {
          this._router.navigate(['/home']);
        }
      })
    );
  }

  logout() {
    this.removeToken();
    this.authData.next(null);
    this._router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (this.isValidTokenExp(decode.exp)) return true;
    }
    return false;
  }

  isLoggedInWithRole(role: string): boolean {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (this.isValidTokenExp(decode.exp) && role === decode.role) {
        return true;
      }
    }
    return false;
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }

  getAuthData() {
    return this.authData.asObservable();
  }

  // ============= Private Helper Methods =============

  private stockToken(token: string): void {
    localStorage.setItem(this.tokenKey, token);
  }

  private removeToken(): void {
    localStorage.removeItem(this.tokenKey);
  }

  private decodeToken(token: string): ITokenData {
    return jwtDecode<ITokenData>(token);
  }

  private isValidTokenExp(exp: number): boolean {
    const expDate = exp * 1000;
    return Date.now() < expDate;
  }

  authInit(): void {
    const token = this.getToken();
    if (token) {
      const decode = this.decodeToken(token);
      if (this.isValidTokenExp(decode.exp)) {
        this.authData.next(decode);
      } else {
        this.logout();
      }
    }
  }
}