import 'dotenv/config'
import express from "express";
import { connectDB } from './config/dbConnect';
import cors from 'cors'
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.js'
import userRoutes from './routes/userRoutes.js'

const app = express()

connectDB()

app.use(cors({
    origin: [
        process.env.DEV_URL,
        process.env.PROD_URL
    ],
    credentials:true,
}))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(cookieParser())


//API ROUTES
app.use('/api',authRoutes)
app.use('/api',userRoutes)


export default app