import { Component, Input } from '@angular/core';
import { Route, Router, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
    @Input() collapsed = false;
    @Input() screenWidth = 0;
  constructor(private router: Router){}



}
