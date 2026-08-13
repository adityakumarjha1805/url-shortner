  // This file is used to connect mongodb to next js .
  // This entire code is copy from code with harry website (link mongodb to next js) page .
  // File name is lib/mongodb.js.
  
import { MongoClient } from 'mongodb'

const uri = process.env.MONGODB_URI
const options = { 
  
}

let client
let clientPromise

if (!process.env.MONGODB_URI) {
  throw new Error('Add Mongo URI to .env.local')
}

if (process.env.NODE_ENV === 'development') { 
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri, options)
    global._mongoClientPromise = client.connect()
  }
  clientPromise = global._mongoClientPromise
} else {
  client = new MongoClient(uri, options)
  clientPromise = client.connect()
}

export default clientPromise