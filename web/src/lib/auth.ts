import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";

const client = new MongoClient(`mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@ac-ihuorhv-shard-00-00.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-01.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-02.eic1loz.mongodb.net:27017/?ssl=true&replicaSet=atlas-1jcxjg-shard-0&authSource=admin`);
const db = client.db();

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: { 
    enabled: true, 
  }, 
  socialProviders: { 
    github: { 
      clientId: process.env.GITHUB_CLIENT_ID as string, 
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string, 
    }, 
  }, 
});