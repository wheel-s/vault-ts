import { PgTable, serial, varchar, integer, timestamp, pgTable } from "drizzle-orm/pg-core";



export const auditLogs = pgTable('audit_logs',{
    id:serial('id').primaryKey(),
    userId:integer('user_id'),
    action: varchar('action', {length:100}),
    fileId:integer('file_id'),
    createdAt:timestamp('created_at').defaultNow()

})