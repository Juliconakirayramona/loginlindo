import { Component } from '@angular/core';
import {servicioAu} from '../servicios/servicio.login'
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ViewEncapsulation } from '@angular/core';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./loginstyle.css'],
})

export class LoginComponent {
  Usuario =  '';
  Password = '';

  constructor (
    private router : Router,
    private servicio : servicioAu) {}
  login (){
    console.log('Login solicitado:', this.Usuario, this.Password);
    const credentials = {Usuario: this.Usuario, Password : this.Password};
      this.servicio.login(credentials).subscribe({
    next : (res) => {
      console.log('token:', res.token);
      this.router.navigate(['dashboard'])      

    },
    error: (err) =>{
      console.error('error', err.error?.message || err.message);
      
    }
  })
  };
}
