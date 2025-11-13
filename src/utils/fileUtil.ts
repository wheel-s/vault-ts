import fs from "fs";
import path from 'path'
import { fileURLToPath } from "url";
import {dirname,} from "path";
import { db } from "../config/db.js";
import { files } from "../models/file.js";
import { eq, and } from "drizzle-orm";


const __filename = fileURLToPath(import.meta.url)
const  __dirname = path.dirname(__filename)
const UPLOAD_DIR = path.join(__dirname, '../../uploads')


export const saveFile = async(file: Express.Multer.File, user_id: number)=>{
    try {

        const isvideo = file.mimetype.startsWith("video/")
        const isimage = file.mimetype.startsWith("image/")
        const isfile = file.originalname.endsWith(".pdf") || file.originalname.endsWith('.docx')
        const category = isvideo ? "video" : isimage ? "images": isfile? "file":"others"

        const [existing] = await db.select()
        .from(files)
        .where(
            and(
                eq(files.filename, file.originalname),
                eq(files.user_id, user_id)
            ))

       
        const  version = existing ? existing.version + 1 : 1

        const useDir =path.join(UPLOAD_DIR, String(user_id), category)
        fs.mkdirSync(useDir, {recursive:true})

        const newpath = path.join(useDir, file.originalname)

        fs.writeFileSync(newpath, file.buffer)

        const result = await db.insert(files).values({
            filename:file.originalname,
            mimetype:file.mimetype,
            filepath:newpath,
            size:file.size,
            user_id,
            version
        }).returning()
        
        return result[0]

    } catch (error) {
        console.log(error)
        return(error)   
    }
}

export const getFile = async(fileId: number)=>{
    const [fileRecord] = await db.select().from(files).where(eq(files.id, fileId))

    if(!fileRecord || fileRecord.isDeleted){
        throw new Error ('file not found')
    }

    return fileRecord
}