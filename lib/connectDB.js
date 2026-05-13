
// import mongoose from 'mongoose';
import {mongoose} from 'mongoose';


const MONGODB_URI = "mongodb://harikaran70037_db_user:232005@ac-z1cnjs3-shard-00-00.rcgxqr2.mongodb.net:27017,ac-z1cnjs3-shard-00-01.rcgxqr2.mongodb.net:27017,ac-z1cnjs3-shard-00-02.rcgxqr2.mongodb.net:27017/?ssl=true&replicaSet=atlas-11y5un-shard-0&authSource=admin&appName=Cluster0";


if (!MONGODB_URI) {
  throw new Error('Please define the MONGODB_URI environment variable inside .env.local');
}


let cached = global.mongoose;


if (!cached) {
  cached = global.mongoose = { conn: null, promise: null };
}


async function connectDB() {
  if (cached.conn) {
    return cached.conn;
  }


  if (!cached.promise) {
    const opts = {
      bufferCommands: false,
    };


    cached.promise = mongoose.connect(MONGODB_URI, opts).then((mongoose) => {
      return mongoose;
    });
  }


  try {
    cached.conn = await cached.promise;
  } catch (e) {
    cached.promise = null;
    throw e;
  }


  return cached.conn;
}


export default connectDB;
