import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NgbCarouselModule } from '@ng-bootstrap/ng-bootstrap';
import { Products } from '../services/products';
import { product } from '../datatype';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-home',
  standalone:true,
  imports: [NgbCarouselModule,CommonModule,RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
popularProducts:undefined | product[]
trendyProduct: undefined | product[]
constructor(private product:Products){}
  ngOnInit(): void {
   this.product.popularProducts().subscribe((data)=>{
console.warn(data);
this.popularProducts=data;
   });
   //trendyProducts api/service called below
   this.product.trendyProducts().subscribe((Data)=>{
 //data transfered in trendyProduct property and it is being called form html
    this.trendyProduct=Data;
   })
  }
}
