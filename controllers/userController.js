import { Note } from "../models/Note"
import { User } from '../models/User.js'

const deleteNote = async (req, res) => {
    const { id } = req.params

    try {

        const note = await Note.findByIdAndDelete({ id })

        if (!note) return res.status(403).json({
            success: true,
            message: 'Could not update note.'
        })

        res.status(200).json({
            success: true,
            message: 'Note deleted successfully.'
        })

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        })   
    }
}
const updateNote = async (req, res) => {
    try {
        const { id } = req.params

        const updates = req.body

        delete updates._id

        const updatedNote = await Note.findByIdAndUpdate(
            id,
            updates,
            {new:true,runValidators:true}
        )

        if (!updateNote) {
            return res.status(404).json({
                message:'No notes context found'
            })
        }
        res.status(200).json({
            success: true,
            message: 'Note was updated',
            data: updatedNote
        })


    } catch (error) {
         
        res.status(500).json({
            success: false,
            message: error.message
        })
        
}
}
const createNote = async (req, res) => {

    const { userId, title, note } = req.body

    const noteExits = await Note.exists({ title })

    if (noteExits) return res.status(403).json({
        success: false,
        message:'Each note should have unique titles.'
    })


    try {
        const note = await Note.create({
            ...req.body
        })

         res.status(201).json({
            success: true,
            data:note,
        })

    } catch (error) {
        return res.status(403).json({
            success: false,
            message:`${error.message}`
        })
    }
    
}
const getNotes = async (req, res) => {
    try {
        const notes = await Note.find()

        if (notes.length === 0) {
            res.status(403).json({
                success: false,
                data:[],
                message: 'No notes were created yet',
            })
        }

        return res.status(200).json({
            success: true,
            date:notes
        })

    } catch (err) {
        return res.status(500).json({
            succes: false,
            message:`Error DB : ${err.message}`
        })
    }

}
const getSingleNote = async (req, res) => {

    const { id } = req.params
    
    try {
        const note = await Note.find({ id })

        if (!note) return res.status(403).json({
            success: false,
            message: 'Note was not found',
        })

         return res.status(200).json({
            succes: true,
            data:note,
        })

        
    } catch (err) {
         return res.status(500).json({
            succes: false,
            message:`Error DB : ${err.message}`
        })
    }
}

const getProfile = async (req, res) => {

    const { id } = req.params
    
    try {
        const profile = await User.findById({ id })

        if (!id) {
            return res.status(400).json(
                {
                    message: "User ID is required"
                });
        }
        return res.status(200).json({
            success: true,
            data: profile,
        })
    } catch (err) {
        return res.status(500).json({
            success: false,
            error: err.message,
        })
    }
}

export {createNote,deleteNote,getNotes,getSingleNote,updateNote,getProfile}