import { loadRemoteModule } from '@angular-architects/native-federation';
import { Routes } from '@angular/router';

export const routes: Routes = [

    {
        path: '', redirectTo: 'welcome', pathMatch: 'full'
    },

    {
        path: 'welcome', loadComponent: () => import('./welcome/welcome').then(m => m.Welcome)   
    },
    {
        path: 'users',
        loadChildren: () => loadRemoteModule('users-app', './user-routes').then(m =>  m.routes)
    }

];
