const Joi = require('joi')

const OrderService = require("../services/order.service");
// const DBService = require("../services/database.service");

const OrderController = {
    getOrders: async (req, res) => {
        const query = req.query;

        const orders = await OrderService.getAll(query);

        res.json(orders)
    },
    getOrderById: async (req, res) => {
        const params = req.params;

        const order = await OrderService.getById(params);

        res.json(order)
    },
    createOrder: async (req, res) => {
        const schema = Joi.object({
            email: Joi.string().email().optional(),
            city: Joi.string().required(),
            firstName: Joi.string().required(),
            lastName: Joi.string().required(),
            address: Joi.string().required(),
            zipCode: Joi.number().integer().required(),
            totalPrice: Joi.number().required(),
            deliveryStatus: Joi.string().valid('Pending', 'Delivered', 'Cancelled', 'Shipped').default('Pending'),
            items: Joi.array().items(Joi.object({
                dishId: Joi.number().required(),
                restaurantId: Joi.number().required(),
                quantity: Joi.number().integer().min(1).required(),
            })).required(),
            createdAt: Joi.string().isoDate().required()
        })

        const { error, value } = schema.validate(req.body);

        console.log(error)
        if (error) return res.status(400).send({ message: error.details[0].message })

        const newOrder = await OrderService.create(req.body);
        return res.status(201).send(newOrder);
    },
    deleteOrder: async (req, res) => {
        const params = req.params;

        const deleted = await OrderService.delete(params);

        if (deleted.deletedCount == 0) {
            return res.status(404).send({ message: 'Order not found' })
        }
        return res.status(204).send();

    },
    updateDeliveryStatus: async (req, res) => {
        const params = req.params;
        const updatedOrder = await OrderService.updateStatus(params, req.body);

        // console.log(updatedOrder);
        return res.status(200).send(updatedOrder)

    }
}

module.exports = OrderController;
