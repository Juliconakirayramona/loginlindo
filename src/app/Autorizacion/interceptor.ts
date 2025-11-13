import { HttpInterceptorFn  } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import  {jwtDecode} from 'jwt-decode';
import { catchError, EMPTY, throwError } from 'rxjs';

function isTokenExpirado (token :string) : boolean {
    try {
        const decoded : any = jwtDecode (token)
        const ahora = Date.now() / 1000
        return decoded.exp > ahora
    }catch (error){
        return true
    }
}

export const Interceptor : HttpInterceptorFn = (req, next) => {
    const router = inject (Router)
    
      const token = localStorage.getItem('auth_token');
      if (!token || isTokenExpirado(token)){
        router.navigate(['login'])
        return EMPTY;
    }
        const clonedRequest = req.clone({
        headers : req.headers.append('Authorization', `Bearer ${token}`)
       });
      return next(clonedRequest).pipe(
        catchError (err => {
            if (err.status == 401 || err.status == 403){
                localStorage.removeItem('auth_token')
                router.navigate(['login'])
            }
                return throwError(() => err)
        }
        )
      )
}