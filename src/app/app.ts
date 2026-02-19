import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NuevoComponente } from './nuevo-componente/nuevo-componente';
import { EjemploBootstrap } from './ejemplo-bootstrap/ejemplo-bootstrap';
import { Interpolacion } from './interpolacion/interpolacion';
import { MostrarMensaje } from './mostrar-mensaje/mostrar-mensaje';
import { Saludar } from './saludar/saludar';
import { ComponenteFor } from './componente-for/componente-for';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NuevoComponente, EjemploBootstrap, Interpolacion, MostrarMensaje,Saludar,ComponenteFor ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('app-5B');
}
