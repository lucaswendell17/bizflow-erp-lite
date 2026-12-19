import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell';

export const routes: Routes = [
  {
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        title: 'Dashboard | BizFlow',
        // Lazy loading: the code is downloaded only when the route is visited.
        loadComponent: () => import('./features/dashboard/dashboard').then((m) => m.Dashboard),
      },
      {
        path: 'customers',
        title: 'Customers | BizFlow',
        loadComponent: () => import('./features/customers/customers').then((m) => m.Customers),
      },
      {
        path: '**',
        title: 'Page not found | BizFlow',
        loadComponent: () => import('./core/not-found/not-found').then((m) => m.NotFound),
      },
    ],
  },
];
