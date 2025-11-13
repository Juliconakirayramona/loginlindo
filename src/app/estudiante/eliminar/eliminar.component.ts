import { Component } from '@angular/core';
import {ToastService} from '../../servicios/Toast.Servicio'
import {ServicioEstudiante} from '../../servicios/ServicioEstudiante'
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 

@Component({
  selector: 'app-eliminar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './eliminar.component.html',
  styleUrls: ['./eliminarstyle.css'],
  
})
export class EliminarComponentEstudiante {
  Id! : number;
  mensaje : string = '';
  toastVisible: boolean = false;
  constructor(private deleteStudent : ServicioEstudiante,
    public toast : ToastService
  ){}
  EliminarEstudiante(Id : number): void{
    if (confirm ("Estás seguro de eliminar el estudiante?")){
      this.deleteStudent.EliminarMateria(Id).subscribe({
        next : (res) => {
          console.log("Estudiante eliminado", res)
          this.toastVisible = true;
          this.toast.mostrar(`Estudiante eliminado`, 'success');
      },
        error : err => {
          console.log ("No se ha podido eliminar el estudiante", err)
          this.mensaje = "Hubo un error al eliminar el estudiante"
          this.toast.mostrar(`Estudiante no encontrado`, 'error');
        }
      })
    }

  }
}
