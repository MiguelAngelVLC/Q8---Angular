import { Routes } from '@angular/router';
 

//Importamos nuestros componentes pagina para usarlos en las rutas: 
import { Inicio } from './pages/inicio/inicio';
import { NuevaTarea } from './pages/nueva-tarea/nueva-tarea';


//Array de rutas de la aplicacion: 
//Añadimos al vector de rutas nuestros componentes página:
export const routes: Routes = [
  { path: '', component: Inicio },
  { path: 'nueva-tarea', component: NuevaTarea }
];