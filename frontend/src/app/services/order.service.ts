import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Order } from '../../interfaces/order.interface';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private orderURL = '/api/orders'

  constructor(private http: HttpClient) { }

  getOrder(): Observable<Order[]> {
    return this.http.get<Order[]>(`http://localhost:3000${this.orderURL}`)
  }

  createOrder(order: Order): Observable<Order[]> {
    return this.http.post<Order[]>(`http://localhost:3000${this.orderURL}`, order)
  }
}

