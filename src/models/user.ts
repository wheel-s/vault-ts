
import {serial, varchar, timestamp, pgTable } from "drizzle-orm/pg-core";


export const users = pgTable('users', {
    id:serial('id').primaryKey(),
    username: varchar('username', {length:50}),
    email: varchar('email', {length:100}).unique(),
    password_hash: varchar('password_hash', {length:255}),
    role: varchar('role', {length:20}).default('user'),
    created_at:timestamp('created_at').defaultNow()
})