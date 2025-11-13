import { Component } from '@angular/core';
import { NavigationEnd, Router, RouterModule } from '@angular/router';
import { FormsModule} from '@angular/forms';
import { CommonModule } from '@angular/common';
import { SidenavComponent } from './sidenav/sidenav.component';
import { BodyComponent } from './body/body.component';
import { ToastComponent } from "./toast/toast.component";
import { filter } from 'rxjs';
import { LoginComponent } from "./login/login.component";
import { HeaderComponent } from './header/header.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import {OverlayModule} from '@angular/cdk/overlay'
import {CdkMenuModule} from '@angular/cdk/menu'
import { FooterComponent } from "./footer/footer.component";


interface SideNavToggle{
  screenWidth: number;
  collapsed: boolean;
}
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [FormsModule,
    CommonModule, RouterModule, SidenavComponent, BodyComponent, HeaderComponent, OverlayModule, CdkMenuModule, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})

export class AppComponent{
  message: string = '';
  title  = 'sidenav';
  showLayout = true;
  islogin = false;

    constructor(private router: Router) {
    
    this.checkLoginStatus();  

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe(() => {
          this.checkLoginStatus()
      });
  }
  checkLoginStatus(){
    this.islogin = !!localStorage.getItem('auth_token')

    if(!this.islogin && this.router.url !== '/login'){
      this.router.navigate(['/login'])
    }
    if (this.islogin && this.router.url == '/login'){
      this.router.navigate (['/dashboard'])
    }
  }

  isSideNavCollapsed = false;
  screenWidth = 0;

  onToggleSideNav(data : SideNavToggle) : void{
    this.screenWidth = data.screenWidth;
    this.isSideNavCollapsed = data.collapsed
    }
  }

