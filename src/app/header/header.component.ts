import { CommonModule, NgClass } from '@angular/common';
import { Component, HostListener, Input } from '@angular/core';
import { Route, Router, ɵEmptyOutletComponent } from '@angular/router';
import {OverlayModule} from '@angular/cdk/overlay'
import {CdkMenuModule} from '@angular/cdk/menu'
import { languages, notifications, userItems } from './headerdummydata';
import { HelpcomponentComponent } from "../helpcomponent/helpcomponent.component";

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, OverlayModule, CdkMenuModule, HelpcomponentComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {
  @Input() collapsed = false;
  @Input() screenWidth = 0;

  canShowSearchAsOverlay = false;
  selectedLanguage: any;

  languages = languages;
  notifications = notifications;
  userItems = userItems


  constructor (private router : Router){

  }
    @HostListener('window:resize', ['evento'])
    onRealize(event: any) {
      this.checkCanShowSearchAsOverlay(window.innerWidth);
      
    }

  ngOnInit(): void{
    this.checkCanShowSearchAsOverlay(window.innerWidth);
    this.selectedLanguage = this.languages[0];
  }
  getHeadClass(): string{
    let styleClass = '';
    if(this.collapsed && this.screenWidth > 768){
      styleClass = 'head-trimmed';
    } else{
      styleClass = 'head-md-screen';
    }
    return styleClass;
  }

  checkCanShowSearchAsOverlay(innerWidth: number) : void {
    if(innerWidth < 845){
      this.canShowSearchAsOverlay = true;
    } else {
      this.canShowSearchAsOverlay = false;
    }
  }
    logout(){
    localStorage.removeItem('auth_token')
    this.router.navigate (['/login'])
  }

  onMenuclick (itemId: string){
    switch (itemId) {
      case 'logout':
        this.logout()
        break;
    }
  }
}
