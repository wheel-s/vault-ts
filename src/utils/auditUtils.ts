import { db } from "../config/db.js";
import { auditLogs } from "../models/auditLogs.js";


export  const logAction = async(userId: number, action:string, fileId?:number)=>{
    await db.insert(auditLogs).values({userId, action, fileId})
}