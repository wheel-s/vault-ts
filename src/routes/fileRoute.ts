import {Router} from 'express'
import { uploadFile, downloadFile, StreamFile } from '../controller/fileController.js'
import { upload} from '../middlewares/uploadMiddleware.js'
import { quotaValidator } from '../middlewares/quotaVlidator.js'
import {authMiddleware} from '../middlewares/authMiddleware.js'


const router = Router()


router.post('/upload', authMiddleware, upload.single('file'), quotaValidator, uploadFile)
router.get('/:id/download', authMiddleware, StreamFile)


export default router
