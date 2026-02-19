import { Component } from '@angular/core';

@Component({
  selector: 'app-interpolacion',
  imports: [],
  templateUrl: './interpolacion.html',
  styleUrl: './interpolacion.css',
})
export class Interpolacion {
  titulo = 'Interpolacion en Angular'
  usuario = {
    nombre: 'Juan',
    apellido: 'Perez',
    edad: 30
  }

  saludar(){
    return `Saludos, ${this.usuario.nombre} ${this.usuario.apellido}`;
  }

  producto = {
    nombreP:'Papa',
    descripcion:'papa',
    Precio: 10
  }

  PIva(Precio:number){
    let IVA = Precio * 1.16;
    return `El precio mas iva es ${IVA}`;
  }
}
