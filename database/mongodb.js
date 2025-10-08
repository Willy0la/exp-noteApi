import mongoose from "mongoose";
import {  DB_URI } from "../config/env.js";

// verify if DB uri string  exist 
if(!DB_URI){
    throw new Error(" NO DB URI FOUND")
}

//this asynchronous function is used to connect to the database  
export const connectDb = async ()=>{

    try {
        await mongoose.connect(DB_URI)
        console.log(`Connected to the  DB  from .env.${process.env.NODE_ENV}.local`)
        
    } catch (error) {
        console.error('Unable to connect to the db',error)
        //stop the process if Database connection fails
        process.exit(1)
    }
}

