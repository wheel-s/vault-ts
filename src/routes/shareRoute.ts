import { Router } from "express";
import { createSharedLink, accessSharedFile } from "../controller/shareController.js";
import { authMiddleware } from "../middlewares/authMiddleware.js";


const router = Router()

router.post('/:fileId', authMiddleware, createSharedLink)
router.get('/:token', accessSharedFile)

export default router

