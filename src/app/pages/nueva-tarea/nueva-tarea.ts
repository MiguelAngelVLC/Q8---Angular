import { Component } from '@angular/core';
import { Cabecera } from '../../components/cabecera/cabecera';
import { FormularioTareas } from '../../components/formulario-tareas/formulario-tareas';
import { Pie } from '../../components/pie/pie';

@Component({
  selector: 'app-nueva-tarea',
  imports: [Cabecera, FormularioTareas, Pie],
  templateUrl: './nueva-tarea.html',
  styleUrl: './nueva-tarea.css',
})
export class NuevaTarea {

}
