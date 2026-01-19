import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';     // Para que muestre el contenido de las paginas/rutas, es necesario importar RouterOutlet.

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],                          // También es necesario agregar RouterOutlet aquí al array.  
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Planificador_de_tareas');
}
