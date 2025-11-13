import type { Request, Response } from "express";
import { saveFile, getFile } from "../utils/fileUtil.js";
import fs from "fs";


export const uploadFile = async(req: Request, res: Response)=>{


   try {
        const file:any = req.file   
        const userId = (req as any).user.id
        console.log(userId)
        if(!file){
            res.status(400).json({error:'No file Uploaded'})
        }
    
        const saved = await saveFile(file, userId)

        res.json({message:'file uploaded', file:saved})

   } catch (error:any) {
        res.status(500).json({error:error.message})
   } 

}


export const downloadFile = async (req: Request, res: Response) => {
    try {
        const fileId = Number(req.params.id)
        const fileRecord = await getFile(fileId)

       if(!fileRecord.filepath || !fileRecord.filename){
        return res.send('wrong something')
       }

        res.download(fileRecord.filepath, fileRecord.filename)
    } catch (err:any) {
        res.status(404).json({err:err.message})
        
    }
}


export const StreamFile = async (req: Request, res: Response) => {
    try {
        const fileId = Number(req.params.id)
        const fileRecord = await getFile(fileId)
        
       if(!fileRecord.filepath || !fileRecord.filename){
        return res.send('wrong something')
       }


        const readStream = fs.createReadStream(fileRecord.filepath)
        res.setHeader('Content-Disposition',`attachment; filename ="${fileRecord.filename}"`)
        res.setHeader('Content-Type', `${fileRecord.mimetype}`)

        readStream.pipe(res)
    } catch (err:any) {
        res.status(404).json({err:err.message})
        
    }
}

