
import multer from "multer";

const storage=multer.memoryStorage();


const fileFilter = (req, file, callback) => {
  const allowedTypes = ["image/jpeg", "image/png", "image/gif"];
  if (allowedTypes.includes(file.mimetype)) {
    callback(null, true);
  } else {
    const error = new Error("Only JPEG, PNG, and GIF images are allowed");
    error.status = 400;
    callback(error);
  }
};

const upload = multer({
  storage:storage,
  fileFilter:fileFilter,
  limits: { fileSize: 2 * 1024 * 1024 },
});

export default upload;
