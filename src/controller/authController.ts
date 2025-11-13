import type { Request,  Response } from "express";
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { db } from "../config/db.js";
import {eq} from 'drizzle-orm'
import {users} from '../models/user.js'
import { logAction } from "../utils/auditUtils.js";



export const register = async(req:Request, res:Response)=>{
    try {
        const {username, email, password, role} = req.body
        const password_hash = await bcrypt.hash(password, 10)

        const result = await db.insert(users).values({username, email, password_hash, role}).returning()
        logAction(10, "REGISTER")
        res.status(201).json({message:"user Created", user: result[0]})

    } catch (error) {
        console.log(error)
        res.status(400).json({error:"something went wrong" + error,})
    }
}


export const login = async(req:Request, res:Response)=>{
    const {email, password } = req.body

    const [user] = await db.select().from(users).where(eq(users.email, email))


    if(!user){
        res.status(400).json({message:"user not found"})
    }
  
    if (!user?.password_hash){
         throw new Error('Invalid credentials')
    }
    const valid = await bcrypt.compare(password, user.password_hash)
   
    if(!valid){
        return res.status(400).json({error:'Invalid credentials'})
    }

    const token = jwt.sign({id:user.id, role: user.role}, String(process.env.JWT_SECRET)||"", {expiresIn:'1d'})
     logAction(user.id, "LOGIN")
    res.status(200).json({token})
    
}   