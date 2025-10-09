const RestaurantService = require("../services/restaurant.service");
// const DBService = require("../services/database.service");

const RestaurantController = {
    getRestaurants: async (req, res) => {
        const query = req.query; // { limit: 2, offset: 0 }

        const restaurants = await RestaurantService.getAll(query);

        res.json(restaurants)
    },
    getRestaurantById: async (req, res) => {
        const params = req.params;

        const restaurant = await RestaurantService.getById(params);

        res.json(restaurant)
    },
}

module.exports = RestaurantController;
