
import { Routes } from '@angular/router';

import { Dashboard } from './pages/dashboard/dashboard';
import { Clientes } from './pages/clientes/clientes';
import { Servicios } from './pages/servicios/servicios';
import { Empleados } from './pages/empleados/empleados';
import { Horarios } from './pages/horarios/horarios';

export const routes: Routes = [

  {
    path: '',
    component: Dashboard,
    pathMatch: 'full'
  },

  {
    path: 'clientes',
    component: Clientes
  },

  {
    path: 'servicios',
    component: Servicios
  },

  {
    path: 'empleados',
    component: Empleados
  },

  {
    path: 'horarios',
    component: Horarios
  },

  {
    path: '**',
    redirectTo: ''
  }

];
