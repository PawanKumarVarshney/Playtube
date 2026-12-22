import multer from "multer"

let storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "./public")
    },
    filename: (res, file, cb) => {
        cb(null, file.originalname)
    }
})

const upload = multer({ storage })

export default updoad