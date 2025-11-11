import { Component, OnInit } from '@angular/core';

import { product } from '../datatype';
import { Products } from '../services/products';
import { CommonModule } from '@angular/common';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { faTrash ,faEdit} from '@fortawesome/free-solid-svg-icons';
import { RouterLink } from '@angular/router';




@Component({
  selector: 'app-seller-home',
  standalone:true,
  imports: [CommonModule, FontAwesomeModule, RouterLink],
  templateUrl: './seller-home.html',
  styleUrl: './seller-home.css'
})
export class SellerHome implements OnInit{
 productList:undefined | product []
 productMessage:undefined | string;
 icon=faTrash;
 editIcon=faEdit;
  constructor(private product:Products){}
  
  ngOnInit(): void {
   this.List();
  }
  deleteProduct(id:number){ 
    console.warn("test id",id);
   this.product.deleteProduct(id).subscribe((result)=>{
if(result){
  this.productMessage="Product is deleted";
  this.List();
}
   })
   setTimeout(()=>{
    this.productMessage=undefined
   },3000)
   }
List(){
  this.product.productList().subscribe((result)=>{
console.warn(result);
this.productList=result;
   })
}
 
}
