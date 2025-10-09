import { HttpClient } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { Restaurant } from "../../interfaces/restaurant.interface";

@Injectable ({
    providedIn: "root"
})

export class RestaurantService {
    private restaurantURL = "api/restaurant";

    constructor (private http: HttpClient) {}

    getRestaurants() : Observable<Restaurant[]> {
        return this.http.get<Restaurant[]>(`http://localhost:3000/${this.restaurantURL}`);
    }
}