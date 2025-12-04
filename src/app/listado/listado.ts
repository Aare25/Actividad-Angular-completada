import { Component, HostBinding } from '@angular/core';

@Component({
  selector: 'app-listado',
  templateUrl: './listado.component.html',
  styleUrls: ['./listado.component.css']
})
export class ListadoComponent {
  items: string[] = ["Item 1", "Item 2", "Item 3"];
  nuevoItem: string = "";

  // Aquí usamos HostBinding para agregar una clase al host
  @HostBinding('class.bg-light') get fondoClaro() {
    return this.items.length < 5; // Si hay menos de 5 items, fondo claro
  }

  @HostBinding('class.bg-warning') get fondoAviso() {
    return this.items.length >= 5; // Si hay 5 o más items, fondo amarillo
  }

  agregarItem(valor: string) {
    if (valor) {
      this.items.push(valor);
    }
  }
}
