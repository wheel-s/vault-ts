import {db} from '../config/db.js'
import { sharedLinks } from '../models/sharedLinks.js'
import crypto from 'crypto'
import {files} from '../models/file.js'
import { eq } from 'drizzle-orm'


export const generateLink =async( fileId:number, expiresInMinutes:number)=>{

    const token = crypto.randomBytes(16).toString('hex')
    const expiresAt = new Date(Date.now()+ expiresInMinutes * 60 *1000)

    const link = await db.insert(sharedLinks).values({fileId, token, expiresAt})

    return token
}

export const getSharedFile = async(token:string)=>{

    const [link]= await db.select().from(sharedLinks).where(eq(sharedLinks.token, token))

    if(!link || !link.expiresAt || !link.fileId){
        throw new Error ("invalid link")

    }
    if (link.expiresAt< new Date()){
        throw new Error('link Expired')
    }

    const [fileRecord] = await db.select().from(files).where(eq(files.id, Number(link.fileId)))

    if(!fileRecord){throw new Error ('file not found')}

    return fileRecord
}