import express from "express";
import { createUser, logIn, logOut } from "../controllers/authController";
import { validateRequest } from "../middlewares/validateRequest";
import { loginSchema,createUserSchema } from "../validators/validators";

const router = express.Router()

router.post('/auth/login', validateRequest(loginSchema), logIn)

router.post('/auth/logout', logOut)

router.post('/auth/create',validateRequest(createUserSchema),createUser)

export default router