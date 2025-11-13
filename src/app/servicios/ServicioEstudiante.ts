import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {environment} from '../../enviroments/enviroment.development'
import { Observable } from 'rxjs';

@Injectable ({
    providedIn: 'root'
})

export class ServicioEstudiante{
    private url = environment.apiURL
    private getAutentication(){
        const token = localStorage.getItem('auth_token')
        return{
            headers : {
                Authorization: `Bearer ${token}`
            }
        }
    }

    constructor (private http : HttpClient ){}
    
    AgregarEstudiante(estudiante : any): Observable <any>{
        return this.http.post( `${this.url}/api/estudiante/agregar`, estudiante, this.getAutentication())

    }
    ObtenerEstudiantes () : Observable <any> {
        return this.http.get(`${this.url}/api/estudiante/obtener`)
    }
    EliminarMateria (Id : number) : Observable<any>{
        return this.http.delete(`${this.url}/api/estudiante/${Id}`)
    }
}