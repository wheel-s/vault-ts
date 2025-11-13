import type { Request, Response } from "express";
import { generateLink, getSharedFile } from "../utils/shareUtil.js";
import fs from 'fs'

export const createSharedLink = async(req:Request, res: Response)=>{
    try {
        const fileId = Number(req.params.fileId)
        const token = await generateLink(fileId, 60)

        res.json({message:'link created', token})

    } catch (error:any) {
        res.status(500).json({err:error.message})
    }
}

export const accessSharedFile = async(req:Request, res: Response)=>{
    try {
        const{token} =req.params
        if(token){
            const file = await getSharedFile(token)
            if(!file.filepath || !file.filename){
                return res.send('something went wrong')
            }
             const readStream = fs.createReadStream(file.filepath)
                    res.setHeader('Content-Disposition',`attachment; filename ="${file.filename}"`)
                    res.setHeader('Content-Type', `${file.mimetype}`)
            
                    readStream.pipe(res)
        }
      
        
    } catch (error:any) {
        res.status(404).json({error: error.message})
        
    }
}