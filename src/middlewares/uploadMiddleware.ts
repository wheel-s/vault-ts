import multer from "multer";

const storage = multer.memoryStorage()

export const upload = multer({
    storage,
    limits:{fileSize:Number(process.env.MAX_FILE_SIZE) || 1024 * 1024* 500},

    fileFilter:(req, file, cb)=>{
        const allowedTypes = ['image/png', 'image/jpg', 'application/pdf', 'video/mp4']
        if (!allowedTypes){
            return cb(new Error( 'file type not allowed'))
        }
        cb(null, true)
    }

})