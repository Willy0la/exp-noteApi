import User from "../models/user.model.js";

import jwt from "jsonwebtoken";
import { JWT_TOKEN, JWT_TTL } from "../config/env.js";
import bcrypt from "bcrypt"

const signup = async (req, res) => {


    try {


        //data expected from the client (data from the request body)
        const { name, email, password } = req.body;

        //check if user has inputted the right data
        if (!name || !email || !password) {
            return res.status(400).json({ message: "All fields are required" });
        }


        //check exisiting if new  user email already exists in the db

        const existingUser = await User.findOne({ email: email })

        //if user exist throw a bad Request Error
        if (existingUser) {
            return res.status(403).json({ message: "Email already exist" })
        }

        //if user doesnt exist, we create new user

        const newUser = await User.create({
            name: name,
            email: email,
            password: password
        })

        //create token for authentication 

        const token = jwt.sign({  user: newUser._id }, JWT_TOKEN, { expiresIn: JWT_TTL })
        //remove password from response
        const userResponse = newUser.toObject()
        delete userResponse.password;


        //STORE DATA AND RESPONSE
        return res.status(201).send({
            token,
            userResponse,
            message: "User successfully Created"
        })





    } catch (error) {
        console.error("Server Error:", error);

        return res.status(500).json({ message: "Internal Server Error" });
    }



}

const signin = async(req,res)=>{

    const {email , password} = req.body

    if(!email || !password){
        return res.status(400).json({
            message:"Kindly fill the  required field"
        })
    }

    const existingUser = await User.findOne({email:email});

    if(!existingUser){
        return res.status(403).json({
           message: "Incorrect  Email "
        })
    }

    const comparePassword = await bcrypt.compare(password,existingUser.password)

    if(!comparePassword){
            return res.status(403).json({
           message: "Incorrect password "
        })
    }

    const token  = jwt.sign({user:existingUser._id}, JWT_TOKEN, {expiresIn:JWT_TTL})
    console.log(token)

    const userResponse = existingUser.toObject();
    delete userResponse.password

    res.status(200).json({
        message:"Login successful",
        token,
        user:userResponse

    })
}

export default {signup, signin}