import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { IUsersRes } from '../models/user.model';
import { AuthService } from './auth-service';
import { Observable, of, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserService {

  constructor(private _http: HttpClient, private _authService: AuthService) { }
  private apiURL = environment.apiURL + 'user';

  getAllUsers() {
    const token = this._authService.getToken();

    if (token) {
      const headers = new HttpHeaders({
        Authorization: `Bearer ${token}`
      })
      // console.log('call endPoint');

      return this._http.get<IUsersRes>(this.apiURL, { headers }).pipe(tap(data => console.log('res: ',data)
        )
        );
    }
    return new Observable<IUsersRes>();
  }

}


