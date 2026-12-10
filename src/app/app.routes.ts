import { Routes } from '@angular/router';
import { Home } from './home/home';
import {LoginPage} from './login-page/login-page';
import {CreateAccount} from './create-account/create-account/create-account';

export const routes: Routes = [
  {
    path: '',
    component: Home,
  },
  {
    path: 'login',
    component: LoginPage,
  },
  {
    path: 'createaccount',
    component: CreateAccount,
  },
];
