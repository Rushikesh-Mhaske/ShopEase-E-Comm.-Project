
import { Component, OnInit } from '@angular/core';


import {NavigationEnd, Router,  RouterLink, RouterOutlet } from '@angular/router';
import { Products } from '../services/products';
import { product } from '../datatype';
import { FormsModule } from '@angular/forms';
import { of } from 'rxjs';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-header',
  standalone:true,
  imports: [RouterLink,CommonModule, RouterOutlet,FormsModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class Header implements OnInit{
  menuType: string= 'default';
  sellerName:string='';
  searchResult:undefined | product[];
  userName:string="";
  cartItems=0;
constructor(private router:Router,private product:Products) {}

  ngOnInit(): void {
    this.router.events.subscribe((event)=>
    {
      if(event instanceof NavigationEnd){
      
        if(localStorage.getItem('seller') && event.url.includes('seller')){
         console.warn('we are in seller area') ;
         this.menuType="seller";

         if(localStorage.getItem('seller')){
          let sellerStore=localStorage.getItem('seller');
          let sellerData=sellerStore && JSON.parse(sellerStore)[0];
          this.sellerName=sellerData.name;
         }
        }else if(localStorage.getItem('user')){
          let userStore=localStorage.getItem('user');
          let userData=userStore && JSON.parse(userStore);
          this.userName=userData.name;
          this.menuType='user';
          this.product.getCartList(userData.id)
        }
        
        else{
          console.warn('outside seller')
          this.menuType="default";
        }
      }
    });
    let cartData=localStorage.getItem('localCart');
    if(cartData){
      this.cartItems=JSON.parse(cartData).length
    }
    this.product.cartData.subscribe((items)=>{
      this.cartItems=items.length
    })
  }
  //seller logout
logout(){
  localStorage.removeItem("seller");
  this.router.navigate(['/']);
}
//userlogout
userLogout(){
 localStorage.removeItem("user");
  this.router.navigate(['/user-auth']);
  this.product.cartData.emit([]);
}
searchProduct(query:KeyboardEvent){
if(query){
  const element=query.target as HTMLInputElement;

//query is passed in searchProducts api
this.product.searchProducts(element.value).subscribe((result)=>{

  if(result.length>5){
result.length=5;  //to specify how many result suggest when searching
}
  
this.searchResult=result;    //all data/result is pushed in searchResult Property
});
}
}
 hideSearchSuggest(){
  this.searchResult=undefined;
 }
 //when mousedown from search bar
 redirectToDetails(id:number){
 this.router.navigate(['product-details/'+id]);
 }
 //to go on the new page when we click on search button
 submitSearch(val:string){

this.router.navigate([`search/${val}`])
 }

};
