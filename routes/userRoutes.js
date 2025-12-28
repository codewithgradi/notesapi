import express from "express";
import {
    createNote,
    deleteNote,
    getNotes,
    getProfile,
    getSingleNote,
    updateNote
} from "../controllers/userController.js";

import { authMiddleware } from "../middlewares/authMiddleware.js";
import { validateRequestt } from '../middlewares/validateRequest.js';
import {createNoteSchema} from '../validators/validators.js'

const router = express.Router()

router.use(authMiddleware)

router.get('/user/notes/', getNotes)
router.get('/user/notes/:id', getSingleNote)
router.put('/user/notes/:id', updateNote)
router.post('/user/notes/', validateRequestt(createNoteSchema), createNote)
router.delete('/user/notes/:id', deleteNote)
router.get('/user',getProfile)

export default router