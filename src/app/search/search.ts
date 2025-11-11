import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Products } from '../services/products';
import { product } from '../datatype';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-search',
  standalone:true,
  imports: [CommonModule,RouterLink],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search implements OnInit{
  searchResult:undefined | product[];
 constructor(private activeRoute: ActivatedRoute,private product:Products) {
    
  }
  ngOnInit(): void {
    let query=this.activeRoute.snapshot.paramMap.get('query');
    console.warn(query)
    query && this.product.searchProducts(query).subscribe((result)=>{
    this.searchResult=result
    })
  }
}
