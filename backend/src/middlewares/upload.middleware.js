import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(), // disk par save nahi hota, seedha ImageKit jata hai
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) return cb(null, true);
    const err = new Error("Only image files are allowed");
    err.status = 400;
    cb(err);
  },
});

export default upload;
