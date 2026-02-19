import { Component } from '@angular/core';

@Component({
  selector: 'app-componente-for',
  imports: [],
  templateUrl: './componente-for.html',
  styleUrl: './componente-for.css',
})
export class ComponenteFor {
  tareas: string[] =[
    'Aprender Angular', 
    'Desarrollar una App',
    'Aprender TypeScript'
  ];
  
}
