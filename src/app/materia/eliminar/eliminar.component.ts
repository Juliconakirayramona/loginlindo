import { Component } from '@angular/core';
import {ToastService} from '../../servicios/Toast.Servicio'
import {ServicioMaterias} from '../../servicios/Materias.Servicio'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
@Component({
  selector: 'app-eliminar',
  standalone: true,
  imports: [ CommonModule, FormsModule],
  templateUrl: './eliminar.component.html',
  styleUrls: ['./eliminarstyles.css'],
})
export class EliminarComponentMateria {
  Id! : number;
  mensaje : string = '';
  toastVisible: boolean = false;
  constructor(private servicioDelete: ServicioMaterias,
    public toast : ToastService
  ){}

  EliminarMateria(Id : number): void{
    if (confirm ("Estás seguro de eliminar la materia?")){
      this.servicioDelete.EliminarMateria(Id).subscribe({
        next : (res) => {
          console.log("Materia Eliminada", res)
          this.toastVisible = true;
          this.toast.mostrar(`Materia Eliminada`, 'success');
      },
        error : err => {
          console.log ("No se ha podido eliminar la materia", err)
          this.mensaje = "Hubo un error al eliminar la materia"
        }
      })
    }

  }
}
