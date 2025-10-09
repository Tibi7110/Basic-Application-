const express = require("express");
const router = express.Router();

const RestaurantController = require("../controllers/restaurant.controller");
const AuthService = require("../services/auth.service");

// router.get(
//   "/",
//   AuthService.validateJWT,
//   AuthService.validateAdmin,
//   RestaurantController.getRestaurants
// );

router.get("/", RestaurantController.getRestaurants);
router.get("/:id", RestaurantController.getRestaurantById);

module.exports = router;
