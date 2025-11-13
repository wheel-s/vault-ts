import type { Request, Response, NextFunction } from "express";
import {eq} from 'drizzle-orm'
import { db } from "../config/db.js";
import { files } from "../models/file.js";


export const quotaValidator = async(req:Request, res:Response, next:NextFunction)=>{
    const userId = (req as any).userid

    const userFiles = await db.select().from(files).where(eq(files.user_id, userId))

    const totalUsed = userFiles.reduce((acc:any , f:any)=> acc +f.size, 0)

    const quota = Number(process.env.USER_QUOTA) || 1024 * 1024 *1024 

    const uploadingSize = req.file?.size || 0

    if(totalUsed + uploadingSize >quota){
        return res.status(400).json({error:'quota exceeded'})
    }

    next()
    
}