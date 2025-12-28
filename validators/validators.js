import { z } from 'zod'

export const createNoteSchema = z.object({
    userId: z.string('User id is required').trim(),
    title: z.string('Title is required').trim(),
    note:z.string('Note can not be empty').trim()
}) 

export const loginSchema = z.object({
    username: z.string('Username  is required').trim(),
    password: z.string('Password is required').trim().min(8,'Password should be at lease 8 characters long'),
})

export const createUserSchema = z.object({
    username: z.string('Username is required').trim(),
    password: z.string('Password is required').trim(),
    email:z.string('Email can not be empty').trim(),
    firstName:z.string('Enter your first name').trim(),
    lastName:z.string('Enter your last name').trim()
})