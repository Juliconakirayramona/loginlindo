import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {environment} from '../../enviroments/enviroment.development'
import { Observable } from 'rxjs';

@Injectable ({
    providedIn : 'root'
})
export class ServicioPromedio{
    private url = environment.apiURL
    private getAutentication(){
        const token = localStorage.getItem('auth_token')
        return{
            headers : {
                Authorization: `Bearer ${token}`
            }
        }
    }

    constructor (private http: HttpClient){}

       Promedio(EstudianteId : number): Observable<any> {
        return this.http.post<number>(`${this.url}/api/materia/promedio/${EstudianteId}`, EstudianteId, this.getAutentication())
    }
        ObtenerEst(): Observable<any> {
        return this.http.get(`${this.url}/api/estudiante/obtener`, this.getAutentication())
    }
}