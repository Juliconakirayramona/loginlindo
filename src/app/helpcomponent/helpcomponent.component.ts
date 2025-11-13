import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-helpcomponent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './helpcomponent.component.html',
  styleUrl: './helpcomponent.component.css'
})
export class HelpcomponentComponent {
  showHelp = false;

  toggleHelp(){
    this.showHelp = !this.showHelp
  }
}
