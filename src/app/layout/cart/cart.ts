import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/services/cart.serviece';

@Component({
  selector: 'app-cart',
  imports: [],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class Cart implements OnInit {
  items: any[] = [];
  totalPrice: number = 0;

  constructor(private http: HttpClient , private cartService:CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    
    this.cartService.getCart().subscribe(cart => {
      this.items = cart?.items || [];
      this.totalPrice = cart?.totalPrice || 0;
    });
  }
}

