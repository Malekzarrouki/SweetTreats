import type { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'order',
    pathMatch: 'full',
  },
  {
    path: 'order',
    loadComponent: () => import('./views/order/order.page').then((m) => m.OrderPage),
  },
  {
    path: 'summary',
    loadComponent: () => import('./views/summary/summary.page').then((m) => m.SummaryPage),
  },
];
