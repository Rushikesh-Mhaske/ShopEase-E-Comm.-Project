import { HttpClient } from '@angular/common/http';
import { EventEmitter, Injectable } from '@angular/core';
import { cart, order, product } from '../datatype';


@Injectable({
  providedIn: 'root'
})
export class Products {
  cartData=new EventEmitter<product[] | []>();
  constructor(private http:HttpClient){}
  addProduct(data:product)
  {
    //API call
  return this.http.post("http://localhost:3000/products",data);
  }

  productList(){
    //API call
    return this.http.get<product[]>("http://localhost:3000/products");
  }

  deleteProduct(id:number){
    //API call
   return this.http.delete(`http://localhost:3000/products/${id}`)
  }

  getProduct(id:string) {
    //API call
return this.http.get<product>(`http://localhost:3000/products/${id}`);
  }

  updateProduct(product:product)
  {
    //api call
return this.http.put<product>(`http://localhost:3000/products/${product.id}`,product);
  }

  //service to show the porducts on the home page slide
  popularProducts(){
return this.http.get<product[]>("http://localhost:3000/products?_limit=3");
  
  }
  //to make product list dynamic
  trendyProducts(){
    return this.http.get<product[]>("http://localhost:3000/products?_limit=8");
  }
  //service to auto suggest the products available while searching 
  searchProducts(query:string){
    return this.http.get<product[]>(`http://localhost:3000/products?q=${query}`);
  }
  localAddToCart(data:product){
let cartData=[];
let localCart=localStorage.getItem('localCart');
if(!localCart){
  localStorage.setItem('localCart',JSON.stringify([data]));
  this.cartData.emit([data]);
}else{

  cartData=JSON.parse(localCart);
   cartData.push(data)
localStorage.setItem('localCart',JSON.stringify(cartData));
this.cartData.emit(cartData);

}
}
removeItemFromCart(productId:number){
  let cartData=localStorage.getItem('localCart');
  if(cartData){
    let items:product[]=JSON.parse(cartData);
    items=items.filter((item:product)=>productId!==item.id);
    localStorage.setItem('localCart',JSON.stringify(items));
this.cartData.emit(items);
  }
  
}
addToCart(cartData:cart){
   return this.http.post("http://localhost:3000/cart",cartData);  
  }

getCartList(userId:number){
  return this.http.get<product[]>("http://localhost:3000/cart?userId="+userId,
    {observe:'response'}).subscribe((result)=>{
    if(result && result.body){
        this.cartData.emit(result.body);
    }
    })
  
}
removeToCart(cartId:number){
   return this.http.delete("http://localhost:3000/cart/"+cartId);  
}
currentCart(){
   let userStore=localStorage.getItem('user');
          let userData=userStore && JSON.parse(userStore);
          return this.http.get<cart[]>('http://localhost:3000/cart?userId='+userData.id);
}
orderNow(data:order){
  return this.http.post('http://localhost:3000/orders',data);
}

orderList(){
    let userStore=localStorage.getItem('user');
    let userData=userStore && JSON.parse(userStore);

    return this.http.get<order[]>('http://localhost:3000/orders?userId='+userData.id);
}
deleteCartItem(cartId:number){
return this.http.delete("http://localhost:3000/cart/"+cartId,{observe:'response'}).subscribe((result)=>{
    this.cartData.emit([]);
})
}
cancelOrder(orderId:number){
  return this.http.delete('http://localhost:3000/orders/'+orderId);
}
}
