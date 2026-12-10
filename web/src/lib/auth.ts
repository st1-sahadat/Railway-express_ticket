import { betterAuth } from "better-auth"
import { mongodbAdapter } from "@better-auth/mongo-adapter"
import { MongoClient } from "mongodb"

const client = new MongoClient(
  `mongodb://${process.env.DB_USER}:${process.env.DB_PASSWORD}@ac-ihuorhv-shard-00-00.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-01.eic1loz.mongodb.net:27017,ac-ihuorhv-shard-00-02.eic1loz.mongodb.net:27017/?ssl=true&replicaSet=atlas-1jcxjg-shard-0&authSource=admin`
)
// Same database the Express API uses, so users and bookings share one cluster.
const db = client.db("railwayDB")

const githubClientId = process.env.GITHUB_CLIENT_ID
const githubClientSecret = process.env.GITHUB_CLIENT_SECRET

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
    minPasswordLength: 8,
  },
  socialProviders:
    githubClientId && githubClientSecret
      ? {
          github: {
            clientId: githubClientId,
            clientSecret: githubClientSecret,
          },
        }
      : undefined,
})
