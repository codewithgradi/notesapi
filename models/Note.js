import mongoose from "mongoose";
import { required } from "zod/mini";

const { Schema } = mongoose

const notesSchema = new Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true,
        index:true,
    },
    title: {
        type: String,
        trim: true,
        required:[true,'Provided note title'],
    },
    note: {
        type: String,
        required:[true,'Note is required']
    }
},{timestamps:true,strict:'throw'}
)

const Note = mongoose.model('Note', notesSchema)

export {Note}