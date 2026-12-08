import { MongoClient } from 'mongodb';
import 'dotenv/config';

const client = new MongoClient(`mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@ac-ihuorhv-shard-00-00.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-01.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-02.eic1loz.mongodb.net:27017/?ssl=true&replicaSet=atlas-1jcxjg-shard-0&authSource=admin`);

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}
export const db = client.db('railwayDB');
// Call this only when your application terminates
export async function disconnectFromMongoDB() {
  await client.close();
}