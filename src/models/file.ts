import { PgTable, serial, varchar, integer ,timestamp,boolean, pgTable } from "drizzle-orm/pg-core";
import { ForeignKey } from "drizzle-orm/gel-core";

export const files = pgTable('files',{
    id:serial('id').primaryKey(),
    filename: varchar('filename',{length:255,}),
    filepath: varchar('filepath', {length:500}),
    size: integer('size'),
    version: integer('version').default(1).notNull(),
    mimetype: varchar('mimetype', {length:80}),
    isDeleted: boolean('is_deleted').default(false),
    createdAt:timestamp('created_at').defaultNow(),
    updatedAt:timestamp('updated_at').defaultNow(),
    user_id: integer('user_id')

})