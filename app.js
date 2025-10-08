import express from "express"
import { PORT  } from "./config/env.js"
import { connectDb } from "./database/mongodb.js"
import { noteRoute } from "./routes/notes.routes.js"

//initialise the  Database when the app starts
connectDb()

//create an instance of express application
const app = express()



//test route for 
app.get("/welcome", (req, res)=>{
  res.send({title: "Welcome to note app"})
})


//mounting all note related routes under this path 
app.use("/api/v1/note", noteRoute)



 //Start the server and listen on the specified PORT
app.listen(PORT, ()=>{
  console.log(`app listening on http://localhost:${PORT}`)
  console.log(PORT)
})