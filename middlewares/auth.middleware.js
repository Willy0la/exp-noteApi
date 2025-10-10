
import jwt from "jsonwebtoken"
import { JWT_TOKEN } from "../config/env.js"

const authMiddleware = (req,res, next)=>{
    // extract the the data from the header

    const authHeader = req.headers['authorization']
//validate if header exist 
    if(!authHeader || !authHeader.startsWith("Bearer ")){
        return res.status(403).json({message:"Header not found"})
    }
try {
    //extract token from header
     const token = authHeader.split(" ")[1]

     const decode = jwt.verify(token, JWT_TOKEN)

     //attach to the user object

     req.user = decode;
     next()
    
} catch (error) {
    
    res.status(401).json({
        message:"Expired token"
    })
   
}
   
}

export default authMiddleware