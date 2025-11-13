import { Component } from '@angular/core';
import {ServicioEstudiante} from '../../servicios/ServicioEstudiante'
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import {ToastService} from '../../servicios/Toast.Servicio'

@Component({
  selector: 'app-agregar',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './agregar.component.html',
  styleUrls: ['./agregarstyles.css'],
})

export class AgregarComponentEst {
Id = ''
nombre : string = '';
toastVisible: boolean = false;

  constructor(
    private servicioest: ServicioEstudiante,){}

  agregar(){
      const nuevoest = {
        Id :this.Id,
        nombre : this.nombre
      }
    
    this.servicioest.AgregarEstudiante(nuevoest).subscribe({
      
      next : (res) =>   {
          console.log("Estudiante agregado", res)
          this.toastVisible = true;
      }
      ,
      error: err => console.log("No se pudo agregar el estudiante", err)
    })
  }

}
