import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { IOrder } from '../../core/models/order.model';
import { Orders } from '../../core/services/orders';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-order',
  imports: [CommonModule],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  constructor(private ordersService: Orders , private cdr:ChangeDetectorRef) { }
 
  ngOnInit(): void {
    this.ordersService.getMyOrders().subscribe({
      next:(res)=>{
        this.orders = res.data;
        console.log(this.orders);
        this.cdr.detectChanges();
        

      },
      error:(err)=>{
        console.log(err);
      }
    });
  }
  orders:IOrder[] = [];





}
