export interface Order{
    email?: string
    city: string
    firstName: string
    lastName: string
    address: String
    zipCode: number
    totalPrice: number
    deliveryStatus: 'Pending' | 'Delivered' | 'Cancelled' | 'Shipped'
    items: [{
        dishId: number
        restaurantId: number
        quantity: number
    }]
    createdAt: Date
}