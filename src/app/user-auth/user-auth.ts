import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { cart, login, product, SignUp } from '../datatype';
import { User } from '../services/user';
import { Products } from '../services/products';
import { timeout } from 'rxjs';

@Component({
  selector: 'app-user-auth',
  imports: [CommonModule,FormsModule],
  templateUrl: './user-auth.html',
  styleUrl: './user-auth.css'
})
export class UserAuth implements OnInit {
  showLogin:boolean=false;
  authError:string="";
constructor(private user:User,private product:Products){}
  ngOnInit(): void {
   this.user.userAuthReload();
  }

signUp(data:SignUp){

this.user.userSignUp(data)
  }

  login(data:login){
this.user.userLogin(data)
this.user.invalidUserAuth.subscribe((result)=>{
console.warn('apple',result)
if(result){
  this.authError="Please enter valid user details!!!";
}else{
  this.localCartToRemoteCart()
}
})
  }

//toggle
openSignUp(){
this.showLogin=false
}
openLogin(){
this.showLogin=true
}
localCartToRemoteCart(){
let data=localStorage.getItem('localCart');
  let user=localStorage.getItem('user');
  let userId=user && JSON.parse(user).id;
if(data){
  let CartDataList:product[]=JSON.parse(data);
  CartDataList.forEach((product:product,index) => {
    let cartData:cart={
      ...product,
      productId:product.id,
      userId
    };
    delete cartData.id;
   setTimeout(()=>{

 this.product.addToCart(cartData).subscribe((result)=>{
 console.warn('item stored in db');
    })
  if(CartDataList.length===index+1){
    localStorage.removeItem('localCart')
  }
   },500);
 
  });
}
setTimeout(()=>{
  this.product.getCartList(userId);
}, 2000);
}
}
