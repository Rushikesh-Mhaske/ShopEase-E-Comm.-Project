
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Products } from '../services/products';
import { product } from '../datatype';

@Component({
  selector: 'app-seller-add-product',
  imports: [FormsModule],
  templateUrl: './seller-add-product.html',
  styleUrl: './seller-add-product.css'
})
export class SellerAddProduct implements OnInit {

 addProductMessage:string|undefined;


constructor(private product:Products){}
  
  ngOnInit(): void {

  }

submit(data:product){

this.product.addProduct(data).subscribe((result)=>{
console.warn(result);
if(result){
  this.addProductMessage="Product is successfully added";
}
setTimeout(()=>this.addProductMessage=undefined,3000);
})

    }  
  

}
