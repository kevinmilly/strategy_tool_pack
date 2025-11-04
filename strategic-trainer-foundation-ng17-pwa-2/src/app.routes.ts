import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', loadComponent: () => import('./app/pages/today/today.page').then(m => m.TodayPage) },
  { path: 'three-move', loadComponent: () => import('./app/pages/three-move/three-move.page').then(m => m.ThreeMovePage) },
  { path: 'premortem', loadComponent: () => import('./app/pages/premortem/premortem.page').then(m => m.PremortemPage) }
];
