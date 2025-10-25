import multer from "multer";

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {fileSize: 10 * 1024 * 1024}, //pour limiter a 10MB
    fileFilter: (req, file, cb) => {
        if (file.mimetype === "application/pdf"){
            cb(null, true);
        } else {
            cb(new Error('Only PDF files are allowed'));
        }
    }
})

export const uploadMiddleware = upload.fields([
    {name: 'cv', maxCount: 1},
    {name: 'cover_letter', maxCount: 1}
])