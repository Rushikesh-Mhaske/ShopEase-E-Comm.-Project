import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Products } from '../services/products';
import { cart, order } from '../datatype';
import { Router } from '@angular/router';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, ],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css'
})
export class Checkout implements OnInit{
  totalPrice:number | undefined;
  cartData:cart[] | undefined;
  orderMsg:string | undefined
  constructor(private product:Products,private router:Router){}
  ngOnInit(): void {
   this.product.currentCart().subscribe((result)=>{
let price=0;
this.cartData=result
result.forEach((item)=>{
  if(item.quantity){
price = price + (+item.price* +item.quantity);
  }

})
this.totalPrice=price+(price/10)+100-(price/10);
console.warn(this.totalPrice);


   })
   
  }
orderNow(data:{email:string,address:string,contact:string}){
let user=localStorage.getItem('user');
let userId=user && JSON.parse(user).id;
if(this.totalPrice){
  let orderData:order={
  ...data,
  totalPrice:this.totalPrice,
  userId,
  id:undefined
  }

this.cartData?.forEach((item)=>{
 setTimeout(()=>{
item.id && this.product.deleteCartItem(item.id)
 },600)
})

this.product.orderNow(orderData).subscribe((result)=>{
if(result){
  this.orderMsg="Your Order has been Placed";

  setTimeout(() => {
    this.router.navigate(['/myorders']);
    this.orderMsg=undefined;
  }, 4000);
}
  })
}
}
}
