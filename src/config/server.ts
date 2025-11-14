import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import helmet from 'helmet'
import authRoutes from '../routes/authRoute.js'
import fileRoute from '../routes/fileRoute.js'
import shareRoute from '../routes/shareRoute.js'
//import {errorHandler} from '../middlewares/errorMiddleware'
//import rateLimiter from '../middlewares/rateLimiter'
import type { Request, Response } from 'express'
import * as dotenv from 'dotenv'
dotenv.config()


const app = express()


app.use(cors())
app.use(express.json())
app.use(helmet())
app.use(morgan('dev'))
//app.use(rateLimiter)


app.get('/',(req: Request, res: Response)=>{res.status(200).json({message:'aha woking'})})

app.use('/api/v1', authRoutes)
app.use('/api/v1', fileRoute)
app.use('/api/v1', shareRoute)

//app.use(errorHandler)


export default app