import { pgTable, serial, integer , varchar, timestamp } from "drizzle-orm/pg-core";

export const sharedLinks = pgTable('shared_links',{
    id: serial('id').primaryKey(),
    fileId: integer('file_id'),
    token:varchar('token' ,{length:255}),
    expiresAt: timestamp('expires_at'),
    createdAt: timestamp('created_at').defaultNow()
    
})