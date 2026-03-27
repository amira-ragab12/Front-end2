import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { IOrdersRes } from '../models/order.model';
import { AuthService } from './auth-service';
import { ITokenData } from '../models/auth.model';

@Injectable({
  providedIn: 'root',
})
export class Orders {
  constructor(private http: HttpClient , private authService:AuthService){}
    getAuthHeaders() {
  return new HttpHeaders({
    'Authorization': `Bearer ${this.authService.getToken()}`
  });
}
  api = environment.apiURL+"orders";

  getMyOrders(){
    return this.http.get<IOrdersRes>(this.api + '/myorders' , {headers:this.getAuthHeaders()});

  }
  createOrder(order:any){
    return this.http.post(this.api , order , {headers:this.getAuthHeaders()});
  }
}
