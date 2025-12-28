import {  User } from '../models/User'

import jwt from 'jsonwebtoken'
const getToken = (req) => {
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        return req.headers.authorization.split(' ')[1];//['Bearer','token']
    } else if (req.cookies && req.cookies.jwt) {
        return req.cookies.jwt
    }
    return null
}
export const authMiddleware = async (req, res, next) => {

    const token = getToken(req)

    if (!token) {
        return res.status(401).json({error:'Not authorized, no token provided'})
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRETE)
        
        const user = await User.findById(decoded.id).select('-password')

        if (!user) {
            return res.status(401).json({error:'Company account no longer exist'})
        }

        req.user = user

        next()
        
    } catch (err) {
        return res.status(401).json({error:'Not authorised, no token provided'})
    }
}

