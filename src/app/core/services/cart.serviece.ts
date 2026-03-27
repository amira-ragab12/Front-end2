import { Injectable } from '@angular/core';
import { AuthService } from './auth-service';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../../environment/environment';
import { ICart, ICartItem } from '../models/cart.model';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = environment.apiURL + 'cart';
  private localCartKey = 'localCart';
  private cartSubject = new BehaviorSubject<ICart | null>(null);

  constructor(private http: HttpClient, private authService: AuthService) {
    this.loadInitialCart();
  }

  // ============= Public Methods =============

  getCart(): Observable<ICart | null> {
    return this.cartSubject.asObservable();
  }

  addToCart(item: ICartItem): Observable<ICart> {
    if (this.authService.isLoggedIn()) {
      const payload = {
        productId: item.product,
        quantity: item.quantity,
        price: item.price,
      };
      return this.http.post<ICart>(`${this.apiUrl}/add`, payload, { headers: this.getAuthHeaders() }).pipe(
        tap(cart => this.cartSubject.next(cart)),
        catchError(this.handleError)
      );
    } else {
      const updatedCart = this.updateLocalCart(item, 'add');
      this.cartSubject.next(updatedCart);
      return of(updatedCart);
    }
  }

  updateCart(item: Partial<ICartItem> & { product: string }): Observable<ICart> {
    if (this.authService.isLoggedIn()) {
      return this.http.put<ICart>(`${this.apiUrl}/update/${item.product}`, { quantity: item.quantity }, { headers: this.getAuthHeaders() }).pipe(
        tap(cart => this.cartSubject.next(cart)),
        catchError(this.handleError)
      );
    } else {
      const updatedCart = this.updateLocalCart(item, 'update');
      this.cartSubject.next(updatedCart);
      return of(updatedCart);
    }
  }

  removeFromCart(productId: string): Observable<ICart> {
    if (this.authService.isLoggedIn()) {
      return this.http.delete<ICart>(`${this.apiUrl}/remove/${productId}`, { headers: this.getAuthHeaders() }).pipe(
        tap(cart => this.cartSubject.next(cart)),
        catchError(this.handleError)
      );
    } else {
      const updatedCart = this.updateLocalCart({ product: productId }, 'remove');
      this.cartSubject.next(updatedCart);
      return of(updatedCart);
    }
  }

  clearCart(): Observable<ICart | { message: string }> {
    if (this.authService.isLoggedIn()) {
      return this.http.delete<{ message: string }>(`${this.apiUrl}/clear`, { headers: this.getAuthHeaders() }).pipe(
        tap(() => {
          const emptyCart: ICart = { items: [], totalPrice: 0, totalQuantity: 0 };
          this.cartSubject.next(emptyCart);
        }),
        catchError(this.handleError)
      );
    } else {
      localStorage.removeItem(this.localCartKey);
      const emptyCart: ICart = { items: [], totalPrice: 0, totalQuantity: 0 };
      this.cartSubject.next(emptyCart);
      return of({ message: 'Cart cleared' });
    }
  }

  syncCart(): Observable<ICart> {
    const localCart = this.getLocalCart();
    if (!localCart.items.length) {
      // Nothing to sync
      return of(localCart);
    }

    return this.http.post<ICart>(`${this.apiUrl}/sync`, { cartItems: localCart.items }, { headers: this.getAuthHeaders() }).pipe(
      tap(backendCart => {
        localStorage.removeItem(this.localCartKey);
        this.cartSubject.next(backendCart);
      }),
      catchError(this.handleError)
    );
  }

  // ============= Private Helper Methods =============

  private getAuthHeaders(): HttpHeaders {
    return new HttpHeaders({
      Authorization: `Bearer ${this.authService.getToken()}`,
    });
  }

  private loadInitialCart(): void {
    if (this.authService.isLoggedIn()) {
      this.fetchCartFromBackend().subscribe(cart => {
        this.cartSubject.next(cart);
      });
    } else {
      const localCart = this.getLocalCart();
      this.cartSubject.next(localCart);
    }
  }

  private fetchCartFromBackend(): Observable<ICart> {
    return this.http.get<ICart>(this.apiUrl, { headers: this.getAuthHeaders() }).pipe(
      catchError(() => of({ items: [], totalPrice: 0, totalQuantity: 0 } as ICart))
    );
  }

  private getLocalCart(): ICart {
    const stored = localStorage.getItem(this.localCartKey);
    if (stored) {
      return JSON.parse(stored);
    }
    return { items: [], totalPrice: 0, totalQuantity: 0 };
  }

  private saveLocalCart(cart: ICart): void {
    localStorage.setItem(this.localCartKey, JSON.stringify(cart));
  }

  private updateLocalCart(
    item: Partial<ICartItem> & { product: string }, // product is mandatory
    action: 'add' | 'update' | 'remove'
  ): ICart {
    let cart = this.getLocalCart();
    const existingIndex = cart.items.findIndex(i => i.product === item.product);

    switch (action) {
      case 'add':
        if (existingIndex !== -1) {
          cart.items[existingIndex].quantity += item.quantity!;
        } else {
          // Ensure required fields exist when adding
          cart.items.push({
            product: item.product,
            name: item.name!,
            quantity: item.quantity!,
            price: item.price!,
            image: item.image!,
          });
        }
        break;

      case 'update':
        if (existingIndex !== -1 && item.quantity !== undefined) {
          cart.items[existingIndex].quantity = item.quantity;
        }
        break;

      case 'remove':
        if (existingIndex !== -1) {
          cart.items.splice(existingIndex, 1);
        }
        break;
    }

    // Recalculate totals
    cart.totalPrice = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
    cart.totalQuantity = cart.items.reduce((sum, i) => sum + i.quantity, 0);

    this.saveLocalCart(cart);
    return cart;
  }

  private handleError(error: any): Observable<never> {
    console.error('Cart service error:', error);
    return throwError(() => new Error(error.message || 'Server error'));
  }
}