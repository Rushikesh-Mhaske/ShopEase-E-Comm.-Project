import { EventEmitter, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { login, SignUp } from '../datatype';
import { BehaviorSubject } from 'rxjs';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root'
})
export class Seller {
 isSellerLoggedIn= new BehaviorSubject<boolean>(false)
 isLoginError =new EventEmitter<boolean>(false)
  constructor(private http:HttpClient, private router:Router){} //to use HttpClient we need to provide HttpClient in main.ts file beause madule got deprecated
  userSignUp(data:SignUp){
   //in this function we call the api
   //for that in constructor wwe need to create instance
  this.http.post("http://localhost:3000/seller",data,{observe:'response'}).subscribe((result)=>{
    this.isSellerLoggedIn.next(true);
    localStorage.setItem('seller',JSON.stringify(result.body));
    this.router.navigate(['seller-home']);
    
  });
}
reloadSeller(){
  if(localStorage.getItem('seller')){
    this.isSellerLoggedIn.next(true);
  //this.router.navigate(['seller-home']);
  }
}
 userLogin(data:login){
console.warn(data)
//upi call code 
this.http.get(`http://localhost:3000/seller?email=${data.email}&password=${data.password}`, 
  { observe: 'response' }
).subscribe((result:any) => {
  console.warn(result);
 
  if(result && result.body && result.body.length)
  {
    console.warn("user logged in")
    localStorage.setItem('seller',JSON.stringify(result.body));
    this.router.navigate(['seller-home']);
  }
  else
  {
console.warn("login failed");
this.isLoginError.emit(true)
  }
});
  }
}
