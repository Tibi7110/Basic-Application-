const express = require("express");
const router = express.Router();

const RestaurantRouter = require('./restaurant.routes')
const OrderRouter = require('./order.routes')
const UserRouter = require('./user.routes')


router.use('/restaurant', RestaurantRouter)
router.use('/orders', OrderRouter)
router.use('/user', UserRouter);


module.exports = router;
