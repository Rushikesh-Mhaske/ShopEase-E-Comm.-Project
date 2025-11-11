import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../services/products';
import { product } from '../datatype';

@Component({
  selector: 'app-seller-update-product',
  imports: [FormsModule],
  templateUrl: './seller-update-product.html',
  styleUrl: './seller-update-product.css'
})
export class SellerUpdateProduct implements OnInit{
  productData:undefined | product
  productMessage:undefined | string;
  constructor(private route:ActivatedRoute,private product:Products){}
  
  ngOnInit():void {
    let productId=this.route.snapshot.paramMap.get('id');
      console.warn(productId);
      productId && this.product.getProduct(productId).subscribe((data)=>{
      console.warn(data);
      this.productData=data
      })
}


  Submit(data:product){
console.warn(data);
//for giving id to the api
if(this.productData){
  data.id=this.productData.id;

}
this.product.updateProduct(data).subscribe((result)=>{
if(result){
  this.productMessage="Product is updated";
}
});
setTimeout(()=>{
  this.productMessage=undefined
},3000)
  }
}
