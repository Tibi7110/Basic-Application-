import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component'; 
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../../interfaces/restaurant.interface';
import { Card } from 'primeng/card';
import { Button, ButtonModule } from 'primeng/button';
import { Router } from '@angular/router'

@Component({
  selector: 'app-home',
  imports: [ButtonModule,HeaderComponent, Card, Button],
  templateUrl: './home.component.html',
  standalone: true,
  styleUrl: './home.component.css'
})

export class HomeComponent implements OnInit {
  restaurant: Restaurant[] = [];
  photoPath = '/photos/restaurant/';

  constructor (private restaurantService: RestaurantService, private router: Router) {}

  visitRestaurant = (id : string) => {
    this.router.navigate(['restaurant', id]);
  }

  ngOnInit() {
    this.restaurantService.getRestaurants().subscribe({
      next: (res) => {
        console.log(res);
        this.restaurant = res;
      },
      error:(err) => {
        console.log(err);
      }
    });
  }
}

