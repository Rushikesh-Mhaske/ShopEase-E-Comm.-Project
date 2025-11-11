import { CanActivateFn } from '@angular/router';
import { Seller } from './services/seller';
import { inject } from '@angular/core';

export const sellerAuthGuard: CanActivateFn = (route, state) => {
 
const sellerService = inject(Seller);  //  Use inject() instead of constructor
 
if(localStorage.getItem('seller')){
    return true
  }
  


return sellerService.isSellerLoggedIn;
};
