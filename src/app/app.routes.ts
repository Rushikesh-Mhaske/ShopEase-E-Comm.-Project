
import { Routes } from '@angular/router';
import { Home } from './home/home';
import { SellerAuth } from './seller-auth/seller-auth';
import { SellerHome } from './seller-home/seller-home';
import { sellerAuthGuard } from './seller-auth-guard';
import { SellerAddProduct } from './seller-add-product/seller-add-product';
import { SellerUpdateProduct } from './seller-update-product/seller-update-product';
import { Search } from './search/search';
import { ProductDetails } from './product-details/product-details';
import { UserAuth } from './user-auth/user-auth';
import { CartPage } from './cart-page/cart-page';
import { Checkout } from './checkout/checkout';
import { MyOrders } from './my-orders/my-orders';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'seller-auth',
    component: SellerAuth
  },
  {
    path: 'seller-home',
    component: SellerHome,
    canActivate: [sellerAuthGuard]
  },
{
  path:'seller-add-product',
  component:SellerAddProduct,
    canActivate: [sellerAuthGuard]
},
{
  path:'seller-update-product/:id',
  component: SellerUpdateProduct,
    canActivate: [sellerAuthGuard]
},
{
component:Search,
path:'search/:query'
},
{
  component:ProductDetails,
  path:'product-details/:id'
},
{
  component:UserAuth,
  path:'user-auth'
},
{
  component:CartPage,
  path:'cart-page'
},
{
  component:Checkout,
  path:'checkout'
},
{
  component:MyOrders,
  path:'myorders'
}
];

