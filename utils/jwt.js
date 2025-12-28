import jwt from 'jsonwebtoken'

export const generateToken = (userId, res) => {
    const idString = userId.toString()

    const payLoad = { id: idString }

    const token = jwt.sign(payLoad, process.env.JWT_SECRETE, {
        expiresIn:process.env.JWT_EXPIRES || '3h'
    })

    res.cookies('token', token, {
        httpOnly: true,
        secure: true,
        sameSite: 'none',
        path: '/',
        maxAge: 1000 * 60 * 60 * 12,
        
    })

    return token
}
