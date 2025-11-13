import { Component, OnInit } from '@angular/core';
import { ServicioEstudiante} from '../../servicios/ServicioEstudiante'
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-obtener',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './obtener.component.html',
  styleUrls: ['./obtenerstyle.css'],
})
export class ObtenerComponentEst implements OnInit{
  estudiantes: any[] = []

  constructor (private estudiantesr :ServicioEstudiante ){}

  ngOnInit(): void {
    this.estudiantesr.ObtenerEstudiantes().subscribe({
      next : (res) => {
        console.log("Estudiantes: ", res)
        this.estudiantes = res;
      },
      error: (err) => {
      console.error("Error al obtener los estudiantes", err)
    }
    },
)
  }

}
