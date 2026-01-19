import { Component } from '@angular/core';
import { Cabecera } from '../../components/cabecera/cabecera';
import { ListaTareas } from '../../components/lista-tareas/lista-tareas';
import { Pie } from '../../components/pie/pie';
import { TarjetaTarea } from '../../components/tarjeta-tarea/tarjeta-tarea';

@Component({
  selector: 'app-inicio',
  imports: [Cabecera, ListaTareas, Pie, TarjetaTarea],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {

}
