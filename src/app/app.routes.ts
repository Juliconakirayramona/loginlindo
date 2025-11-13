import { Routes } from '@angular/router';
import {LoginComponent} from './login/login.component'
import {AgregarComponentEst } from './estudiante/agregar/agregar.componentEst'
import {ObtenerComponentEst} from './estudiante/obtener/obtener.componentEst'
import {AgregarComponentM} from './materia/agregar/agregar.component'
import {ObtenerComponentM} from './materia/obtener/obtener.component'
import {PromedioComponent} from './materia/promedio/promedio.component'
import {EliminarComponentMateria} from './materia/eliminar/eliminar.component'
import {EliminarComponentEstudiante} from './estudiante/eliminar/eliminar.component'
import {DashboardComponent} from './dashboard/dashboard.component'
import { Buscarmateria } from './materia/buscarmateria/buscarmateria';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent, title: 'Login'},
  { path : 'dashboard', component:  DashboardComponent, title: 'Dashboard -Página de bienvenida'},
  {
    path : 'estudiante',
    children : [
        { path : 'agregar', component: AgregarComponentEst, title: 'Agregar Estudiante' },
        { path : 'obtener', component :ObtenerComponentEst, title: 'Ver lista de estudiantes' },
        { path : 'eliminar', component : EliminarComponentEstudiante, title: 'Eliminar estudiante'}
    ]
  },
  {
    path : 'materias',
    children : [
      { path: 'agregar', component : AgregarComponentM, title: 'Agregar Materia'},
      { path : 'obtener', component : ObtenerComponentM, title: 'Ver lista de materias' },
      { path : 'eliminar', component :EliminarComponentMateria, title: 'Eliminar materia'},
      {path : 'buscar', component: Buscarmateria}
    ]
        
  },
  { path : 'promedio', component :PromedioComponent, title: 'Calcular promedio'}
];
