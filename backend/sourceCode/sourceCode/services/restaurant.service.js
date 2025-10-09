const DB = require('../config/restaurants');
const DatabaseService = require('./database.service');

const Constants = {
    collectionName: 'restaurants',
};

const RestaurantService = {
    getAll: async (query) => {
        let { limit, offset } = query;

        if (!limit) {
            limit = 10;
        }

        if (!offset) {
            offset = 0;
        }

        const restaurantCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const restaurants = await restaurantCollection.find({}, { projection: { _id: 0 }, limit: parseInt(limit), skip: parseInt(limit) * parseInt(offset) }).toArray();
        return restaurants;
    },
    getById: async (params) => {
        let id = params.id;

        const restaurantCollection = await DatabaseService.goToCollection(Constants.collectionName);
        const restaurant = await restaurantCollection.findOne({ id: parseInt(id) });

        return restaurant;


    }
}

module.exports = RestaurantService;