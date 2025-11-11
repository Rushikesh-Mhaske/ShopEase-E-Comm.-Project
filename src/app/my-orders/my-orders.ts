import { Component, OnInit } from '@angular/core';
import { Products } from '../services/products';
import { order } from '../datatype';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-my-orders',
  imports: [CommonModule],
  templateUrl: './my-orders.html',
  styleUrl: './my-orders.css'
})
export class MyOrders implements OnInit{
 orderData:order[] | undefined;

 constructor(private product:Products){}

  ngOnInit(): void {
this.getOrderList();
  }

cancelOrder(orderId:number|undefined){
orderId && this.product.cancelOrder(orderId).subscribe((result)=>{
this.getOrderList();
})
}

getOrderList(){
this.product.orderList().subscribe((result)=>{
this.orderData=result
})
}
}
