import { Routes } from '@angular/router';

export const routes: Routes = [
 
  {
    path: '',
    loadComponent: () => import('./users-list/users-list').then((m) => m.UsersList),
  },
  {
    path: 'user-form',
    loadComponent: () => import('./users-form/users-form').then((m) => m.UsersForm),
  },
  {
    path: 'user-form/:id',
    loadComponent: () => import('./users-form/users-form').then((m) => m.UsersForm),
  }
];
