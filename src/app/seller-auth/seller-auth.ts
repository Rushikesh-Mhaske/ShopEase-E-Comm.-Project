import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Seller } from '../services/seller';
import { Router } from '@angular/router';
import { SignUp } from '../datatype';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-seller-auth',
  standalone:true,
  imports: [FormsModule,CommonModule],
  templateUrl: './seller-auth.html',
  styleUrl: './seller-auth.css'
})
export class SellerAuth implements OnInit {
  constructor(private seller:Seller,private router:Router){}//instance of seller and router
 
  showLogin=true;
  authError:string='';
  ngOnInit():void{
    this.seller.reloadSeller()
  }

// object is the type of data  / instead of weuse SignUp which is the interface we decared for the datatype 
  signUp(data:SignUp):void
  {
    console.warn(data);
    this.seller.userSignUp(data) //this is to collecct data from form and send to the api
    //called the service usersignup from seller.ts
  }
  login(data:SignUp):void
  {
    this.authError='';
//console.warn(data);
this.seller.userLogin(data);

this.seller.isLoginError.subscribe((isError)=>{
if(isError){
  this.authError="Email or password is not correct";
}
});

  }
  //toggle between login and signup form
  openLogin()
  {
this.showLogin=true
  }
 openSignUp()
 {
  this.showLogin=false
 }

}
