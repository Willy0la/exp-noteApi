

//This router handles all note-related requests and maps them to their respective handlers.
import { Router } from "express";
import createNote from "../controllers/note.controller.js";
import authMiddleware from "../middlewares/auth.middleware.js";

//instantiate Router from express application
 const noteRoute =Router()




//This route handles the creation of note

noteRoute.post('/create',authMiddleware, createNote)

//This route handles the getting all notes from all user
noteRoute.get('/', (req,res)=>{

  res.send ({title:"Get all Notes"})

})
//This route handles the getting notes from a specific user
noteRoute.get('/:id', (req,res)=>{

  res.send ({title:"Get note "})

})

//This route handles the updating notes from a specific user
noteRoute.put('/:id', (req,res)=>{

  res.send ({title:"Update note "})

})

//This route handles the getting all notes from a specific user
noteRoute.delete('/:id', (req,res)=>{

  res.send ({title:"Delete note "})

})

export default noteRoute   