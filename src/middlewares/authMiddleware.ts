
import type { Request, Response, NextFunction } from 'express'
import {users} from '../models/user.js'
import jwt from 'jsonwebtoken'
//import {redis} from '../config/redis'
import {eq} from 'drizzle-orm'
import { db } from '../config/db.js'





interface JwtPayload{
    id:number,
    role:'user'|'admin'
}

export interface AuthenticatedRequest  extends   Request{
    user?:JwtPayload
}

export const authMiddleware = async(req: AuthenticatedRequest, res:Response, next: NextFunction)=>{
    
        const authHeader = req.headers.authorization
      
        if(!authHeader || !authHeader.startsWith('ApiKey')){
            return res.status(401).json({error:'Invalid credentials'})
        }
        const token = authHeader.split(' ')[1]

        if(!token){
            return res.json('Invalid or Expired token')
        }
        try {
            
        const secret = String(process.env.JWT_SECRET) || ""

        if(!secret){
            return res.status(500).json("Server Configuration error")
           
        }
        const decoded = jwt.verify(token, secret) as JwtPayload
        
        if(!decoded){
            return res.send('wrong something')
        }

        const [user] = await db.select().from(users).where(eq(users.id, decoded.id))
        if(!user ){
            return res.status(401).json({error:'user not found'})   
        }
        if(user.role !== 'admin'){ 
           return res.json('nooo!!')
        }
        req.user = {id:user.id, role:user.role}
        

        next()

    } catch (error:any) {
        console.log('Autherror:', error.message)
        return res.status(401).json({error:'Invalid or Expired token', msg: error.message})
    }

}









