import mongoose from "mongoose";

const { Schema } = mongoose.Schema

const userSchema = new Schema({
    username: {
        type: String,
        required: [true,'Username is required'],
        trim: true,
    },
    password: {
        type: String,
        required: [true,'Password is required'],
        trim: true,
        select:false,
    },
    email: {
        type: String,
        trim : true,
    },
    firstName: {
        type: String,
        trim : true,
    },
    lastName: {
        type: String,
        trim : true,
    },

},{timestamps:true,strict:'throw'},

)

const User = mongoose.model('User', userSchema)

export { User }