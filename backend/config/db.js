const { MongoClient } = require ("mongodb");

const client = new MongoClient (process.env.MONGODB_URI);

async function connectDB() {
    try{
        await client.connect();
        console.log("MongoDB connected succesfully");
    } catch (error) {
        console.error("MongoDB connection failed:",error);
        process.exit(1);

    }
}

module.exports = {client, connectDB};