import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Binosys — Applications, Software & SaaS', loadComponent: () => import('./pages/home').then(m => m.Home) },
  { path: 'services', title: 'Services — Binosys', loadComponent: () => import('./pages/services').then(m => m.Services) },
  { path: 'about', title: 'About Us — Binosys', loadComponent: () => import('./pages/about').then(m => m.About) },
  { path: 'contact', title: 'Contact — Binosys', loadComponent: () => import('./pages/contact').then(m => m.Contact) },
  { path: '**', redirectTo: '' },
];
