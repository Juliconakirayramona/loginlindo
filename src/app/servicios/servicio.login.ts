import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {environment} from '../../enviroments/enviroment.development'
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable ({
    providedIn : 'root'

})

export class servicioAu {
    private url = environment.apiURL

    constructor (private http: HttpClient){}

    login(credentials: {Usuario: string, Password: string}) : Observable<any>{
        return this.http.post<{token : string}>(`${this.url}/api/User/Login`, credentials ).pipe(
            tap (res => {
                console.log('Respuesta de la API: ', res)
                localStorage.setItem('auth_token', res.token)
            }),
            catchError (err => {
                console.error ('Error con el login', err);
                return throwError(() =>err)
            })
        );
    }
}