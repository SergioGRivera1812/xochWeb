import { Component } from '@angular/core';
import { Router } from '@angular/router';


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {
constructor(private router: Router) {}

  navigateTo(path: string) {
    this.router.navigate([`/${path}`]);
    console.log(this.router.navigate([`/${path}`]));
    
  }
}
