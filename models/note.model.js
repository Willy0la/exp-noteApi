import mongoose from "mongoose"
const NoteSchema  = new mongoose.Schema({

    title:{type:String, required:[true,"Title field is required"] },
    category:{type:String, enum:["Bible-Study", "Scribble", "Inspiration","" ], default:""},
    description:{type:String  },
    user:{type:mongoose.Types.ObjectId, ref:"User", required:true,}
    

},{timestamps:true})

const Note = mongoose.model("Note", NoteSchema)

export default Note