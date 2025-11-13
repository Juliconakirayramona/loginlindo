import { Component } from '@angular/core';
import { ServicioMaterias } from '../../servicios/Materias.Servicio';
import { CommonModule, NgClass, NgFor } from '@angular/common';
import { FormsModule, NgModel } from '@angular/forms';

@Component({
  selector: 'app-buscarmateria',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './buscarmateria.html',
  styleUrl: './buscarmateria.css'
})
export class Buscarmateria {
  Id!: number
  mesagge: string = ''

  constructor (private buscarPorId : ServicioMaterias){}

  BuscarMateria (Id: number) : void {
    this.buscarPorId.BuscarMateria(Id).subscribe({
      next : (res) => {
        console.log("materia encontrada", res)
      },
      error: (err) => {
        console.log("Materia no encontrada", err)
      }
    })

  }
}
