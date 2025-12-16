import { Routes } from '@angular/router';
import { App } from './app';
import { Shop } from './shop/shop/shop';
import { Register } from './shop/auth/register/register';
import { Login } from './shop/auth/login/login';

export const routes: Routes = [
  {
    path: '',
    component: Shop
  },
  {
    path: 'products',
    loadComponent: () =>
      import('./shop/productManagement/product-manage/product-manage')
        .then(c => c.ProductManage)
  },
  {
    path: 'products/add',
    loadComponent: () =>
      import('./shop/productManagement/add-product/add-product')
        .then(c => c.AddProduct)
  },  {
     path: 'products/Edit/:id',
    loadComponent: () =>
      import('./shop/productManagement/edit-product/edit-product')
        .then(c => c.EditProduct)
  }
  , { path: 'register', component: Register },
 { path: 'login', component: Login}
];


