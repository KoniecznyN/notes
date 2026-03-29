import { MongoClient } from "mongodb";

const connectToMongoDB = async () => {
  try {
    const mongoClient = new MongoClient("mongodb://127.0.0.1:27017");
    await mongoClient.connect();
    console.log("+---------------- Connected to MongoDB!");
    return mongoClient.db("test_db_nazwisko_imie");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    throw error;
  }
};

export { connectToMongoDB };
