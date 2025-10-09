const { MongoClient } = require('mongodb');

const Constants = {
    DB: null,
    CLIENT: null,
}

const DatabaseService = {
    connectToMongoDB: async () => {
        console.log("Connecting to mongoDB...");

        Constants.CLIENT = await MongoClient.connect(
            process.env.MONGO_CONNECTION_STRING
        );
        Constants.DB = Constants.CLIENT.db('glovoByLenovo');

        return Constants.DB;
    },

    goToCollection: async (collectionName) => {
        if (!Constants.DB) {
            await DatabaseService.connectToMongoDB();
        }

        return Constants.DB.collection(collectionName);
    },
};

module.exports = DatabaseService;