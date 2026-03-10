import { Routes } from '@angular/router';
import { Access } from './access';
import { Error } from './error';
import { AppLogin } from './app-login/app-login';

export default [
    { path: 'access', component: Access },
    { path: 'error', component: Error },
    { path: 'login', component: AppLogin }
] as Routes;
