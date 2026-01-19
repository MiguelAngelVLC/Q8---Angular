import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Para que los enlaces routerLink funcionen en el componente Cabecera, es necesario importar RouterLink. 

@Component({
  selector: 'app-cabecera',
  imports: [RouterLink],                      // También es necesario agregar RouterLink aquí al array. 
  templateUrl: './cabecera.html',
  styleUrl: './cabecera.css',
})
export class Cabecera {

}
