import mongoose from "mongoose"
import dotenv from 'dotenv'
 dotenv.config()

export const connectDB = () =>{
    mongoose.connect(process.env.mongo_url)
    .then(() => console.log("database connected."))
}