import { User } from '../models/User.js'
import bcrypt from 'bcrypt'
import {generateToken} from '../utils/jwt.js'

const logIn = async (req, res) => {
    const { username, password } = req.body
    
    try {
        
    
        const user = await User.findOne({ username })
            .select('+password')
    

        if (!user) {
            return res.status(401).json({
                sucess: false,
                message: 'User does not exist'
            })
        }
        const isValidPassword = await bcrypt.compare(password, user.password)

        if (!user || !isValidPassword) {
            return res.status(403).json({
                success: false,
                message: 'Invalid credentials.'
            })
        }

        generateToken(user._id, res)

        const safeData = user.toObject()
    
        return res.status(200).json({
            success: true,
            data: safeData,
        })
    } catch (err) {
        return res.status(500).json({message:`Error while accessing DB : ${err.message} `})
    }


}
const logOut = async (req, res) => {
    res.cookies('token', '', {
        httpOnly: true,
        expires: new Date(0),
    })

    res.status(200).json({
        message:'Logged out Successfully'
    })
}
const createUser = async (req, res) => {

    const { username, password } = req.body
    
    const userExists = await User.exists({ username })

    if (userExists) return res.status(403).json({
        success: false,
        message:'Username is taken',
    })

    const salt = await bcrypt.genSalt(10)

    const hashedPassword = await bcrypt.hash(password, salt)
    
    try {
        const user = await User.create(
            {
                ...req.body,
                password: hashedPassword
            })
        res.status(200).json({
            success: true,
            date:user,
            
        })
        
    } catch (error) {

        if (error.code === 11000) {
            return res.status(400).json({ 
            message: `${Object.keys(error.keyValue)} already exists.` 
        });
    }
        return res.status(500).json({message:error.message})
    }

}   

export{logIn,createUser,logOut}