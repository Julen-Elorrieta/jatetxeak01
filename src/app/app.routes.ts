import { Routes } from '@angular/router';
import { Zerrenda } from './pages/zerrenda/zerrenda';

export const routes: Routes = [

    { path: '', component: Zerrenda },
  { path: '', redirectTo: '/', pathMatch: 'full' },
  { path: '**', redirectTo: '/' },
];
