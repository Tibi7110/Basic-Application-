const express = require('express');
const router = express.Router();

const OrderController = require('../controllers/order.controller')

router.get('/', OrderController.getOrders);
router.get('/:id', OrderController.getOrderById);
router.post('/', OrderController.createOrder);
router.delete('/:id', OrderController.deleteOrder);
router.patch('/:id', OrderController.updateDeliveryStatus);


module.exports = router;
