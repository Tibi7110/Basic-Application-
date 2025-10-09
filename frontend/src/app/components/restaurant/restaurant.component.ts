import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { RestaurantService } from '../../services/restaurant.service';
import { Restaurant } from '../../../interfaces/restaurant.interface';
import { AdminComponent } from "../admin/admin.component";
import { ActivatedRoute, RouterStateSnapshot } from '@angular/router';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';
import { Product } from '../../../interfaces/product.interface';
import { BaseStyle } from 'primeng/base';


@Component({
  selector: 'app-restaurant',
  imports: [HeaderComponent, AdminComponent, CardModule, ButtonModule],
  templateUrl: './restaurant.component.html',
  styleUrl: './restaurant.component.css'
})
export class RestaurantComponent implements OnInit {

  restaurant: Restaurant[] = [];
  restId = '';
  selectedRestaurant!: Restaurant;
  photoURL = '/photos/dishes/'
  products: any[] = [];

  constructor(private restaurantService: RestaurantService, private route: ActivatedRoute) { }

  ngOnInit() {

    this.restId = this.route.snapshot.params['id'] || '0';
    this.restaurantService.getRestaurants().subscribe({
    next: (res) => {
        console.log(res);
        this.restaurant = res;

        this.selectedRestaurant = this.restaurant.filter((restaurant) => restaurant.id.toString() == this.restId)[0]

        this.products = this.selectedRestaurant.dishes.map((product) => {
          return { ...product, quantity: 0 }
        })
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  decrement(id: number) {
    if (this.products[id - 1].quantity == 0)
      alert("No products in the cart");
    else
      this.products[id - 1].quantity--;
  }
  increment(id: number) {
    this.products[id - 1].quantity++;
  }
  add_to_basket(product: any) {
    let basket: any[] = JSON.parse(localStorage.getItem('basket') || '[]')

    basket.push(product);
    localStorage.setItem('basket', JSON.stringify(basket));
    console.log(basket);
  }
}
