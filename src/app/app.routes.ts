import { Routes } from '@angular/router';
import { Zerrenda } from './pages/zerrenda/zerrenda';
import { Xehetasuna } from './pages/xehetasuna/xehetasuna';

export const routes: Routes = [

  { path: '', component: Zerrenda },
  { path: 'xehetasuna/:id', component: Xehetasuna },
  { path: '', redirectTo: '/', pathMatch: 'full' },
  { path: '**', redirectTo: '/' },
];
