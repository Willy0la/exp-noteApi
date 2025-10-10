import Note from "../models/note.model.js"

const createNote = async (req, res) => {

    //Expected data from the client that will be parsed in the req.body

    const { title, category, description } = req.body
    

    //early validation since user can create only title and  leave the remaining field empty


    if (!title) {
        return res.status(400).json({ message: "KIndly fill in this field" })
    }

    let finalTitle = title

    //validate if title exists
    const existing = await Note.findOne({ title: finalTitle, user: req.user._id });

    if (existing) {
        // Count how many notes already start with this title
        const count = await Note.countDocuments({
            title: { $regex: `^${finalTitle}` },
            user: req.user._id
        });

        finalTitle = `${finalTitle}-${count + 1}`;
    }

    const newNote = await Note.create({
        title, category, description
        , user: req.user._id
    })

    res.status(201).json({
        message: "Note successfully created",
        data: newNote,
        success: true

    })

}

export default createNote