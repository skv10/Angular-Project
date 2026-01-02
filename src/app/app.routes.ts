import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/dashboard/dashboard').then((m) => m.Dashboard),
  },
  {
    path: 'profile',
    loadComponent: () =>
      import('./components/profile-page/profile-page').then((m) => m.ProfilePage),
  },
];
