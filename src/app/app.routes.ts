import { Routes } from '@angular/router';
import { Layout } from './layout/layout';

import { Home as LayoutHome } from './layout/home/home';
import { Dashboard } from './dashboard/dashboard';
import { Home } from './dashboard/home/home';
import { Addproduct } from './dashboard/addproduct/addproduct';
import { Categories } from './dashboard/categories/categories';
import { Orders } from './dashboard/orders/orders';
import { Overview } from './dashboard/overview/overview';
import { Products as adminProducts } from './dashboard/products/products';
import { Subcategories } from './dashboard/subcategories/subcategories';
import { Users } from './dashboard/users/users';
import { Notfound } from './notfound/notfound';
import { Login } from './login/login';
import { ListUsers } from './dashboard/list-users/list-users';
import { Reg } from './layout/reg/reg';
import { unSavedchangedGuard } from './core/guards/un-savedchanged-guard';
import { Order } from './layout/order/order';
import { Cart } from './layout/cart/cart';
import { ProductComponent } from './layout/product/product';
import { CategoriesComponent } from './layout/categories/categories';
import { ProductDetails } from './layout/product-details/product-details';

export const routes: Routes = [
  {
    path: "", component: Layout, children: [
      { path: "", redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: LayoutHome },
      { path: 'products', component: ProductComponent },
      { path: 'categories', component: CategoriesComponent },
      { path: 'signup', component: Reg, canDeactivate: [unSavedchangedGuard] },
      { path: "order", component: Order },
      { path: "cart", component: Cart },
      {path:'productdetailes/:slug' , component:ProductDetails}

    ]
  },
  {
    path: 'dashboard', component: Dashboard, children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'addProduct', component: Addproduct },
      { path: 'usersList', component: Categories },
      { path: 'order', component: Orders },
      { path: 'overview', component: Overview },
      { path: 'products', component: adminProducts },
      { path: 'subcategories', component: Subcategories },
      { path: 'users', component: ListUsers }
    ]
  },
  { path: 'login', component: Login },
  { path: '**', component: Notfound }
];
