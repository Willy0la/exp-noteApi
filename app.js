import express, { urlencoded } from "express"
import { PORT  } from "./config/env.js"
import { connectDb } from "./database/mongodb.js"
import authController from "./controllers/auth.controller.js"
import cookieParser from "cookie-parser"
import noteRoute from "./routes/notes.route.js"

//initialise the  Database when the app starts
connectDb()

//create an instance of express application
const app = express()

app.use(express.json())
app.use(cookieParser())
app.use(urlencoded({extended:false}))

//test route for 
app.get("/welcome", (req, res)=>{
  res.send({title: "Welcome to note app"})
})


//mounting all note related routes under this path 
app.use("/api/v1/note", noteRoute)
app.use("/api/v1/user", authController.signup)
app.use("/api/v1/user", authController.signin)


 //Start the server and listen on the specified PORT
app.listen(PORT, ()=>{
  console.log(`app listening on http://localhost:${PORT}`)
  console.log(PORT)
})