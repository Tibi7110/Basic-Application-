import { Component, Input } from '@angular/core';
import { FoodvoLogoComponent } from '../../icons/foodvo-logo/foodvo-logo.component';
import { Button } from 'primeng/button';
import { Router } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [FoodvoLogoComponent, Button],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent {

  @Input() address: string = '';

  constructor (private router: Router) {}

  openCart() {
    this.router.navigate(['order'])    
  }
  redirectToLogin() {
    console.log("Redirect");
    this.router.navigate(['login'])
  }
}
