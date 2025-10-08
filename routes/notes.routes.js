

//This router handles all note-related requests and maps them to their respective handlers.
import { Router } from "express";

//instantiate Router from express application
export const noteRoute =Router()




//This route handles the creation of note

noteRoute.post('/create', (req,res)=>{

  
  res.send ({title:"Create new note"})

})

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