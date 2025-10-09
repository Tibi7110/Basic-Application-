import { Component, OnInit } from '@angular/core';
import { HeaderComponent } from '../header/header.component';
import { InputTextModule } from 'primeng/inputtext';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RestaurantComponent } from '../restaurant/restaurant.component';
import { OrderService } from '../../services/order.service';
import { Order } from '../../../interfaces/order.interface';
import { routes } from '../../app.routes';
@Component({
  selector: 'app-order',
  imports: [HeaderComponent, InputTextModule, ReactiveFormsModule],
  templateUrl: './order.component.html',
  styleUrl: './order.component.css'
})
export class OrderComponent implements OnInit {

  products: any[] = []
  orderForm: FormGroup = new FormGroup({
    firstName: new FormControl('', Validators.required),
    lastName: new FormControl('', Validators.required),
    address: new FormControl('', Validators.required),
    zipCode: new FormControl(0, Validators.required),
    city: new FormControl('', Validators.required),
})

  constructor(private orderService: OrderService) { }

  ngOnInit(): void {
    this.products = JSON.parse(localStorage.getItem('basket') || '[]')

    console.log(this.products)
  }

  totalcostCalculation() {
    let sum = 0
    this.products.forEach((product: any) => { sum = sum + product.price * product.quantity })

    return sum
  }

  onSubmit() {
    const reqProds = this.products.map((product) => {
    console.log(product.restaurantId)
      return {
        dishId: product.id,
        restaurantId: Number.parseInt(product.restaurantId),
        quantity: product.quantity,
      }
    })

    const reqBody: Order = {
      ...this.orderForm.value,
      totalPrice: this.totalcostCalculation(),
      deliveryStatus: 'Pending',
      createdAt: new Date(),
      items: reqProds,
    }
    console.log(reqBody)
    console.log(this.orderForm.value)

    this.orderService.createOrder(reqBody).subscribe({
      next: (res) => {
        console.log(res)
      },
      error: (err) => {
        console.error(err)
      }
    })
  }

}

