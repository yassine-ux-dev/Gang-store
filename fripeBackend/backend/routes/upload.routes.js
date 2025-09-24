import path from "path";
import express from "express";
import multer from "multer"; // ✅ Remettre l'import

const router = express.Router();

// ✅ Configuration du storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    const extname = path.extname(file.originalname);
    cb(null, `${file.fieldname}-${Date.now()}${extname}`);
  },
});

// ✅ Filtrage des types de fichiers
const fileFilter = (req, file, cb) => {
  const filetypes = /jpe?g|png|webp/;
  const mimetypes = /^image\/(jpeg|png|webp)$/;

  const extname = path.extname(file.originalname).toLowerCase();
  const mimetype = file.mimetype;

  if (filetypes.test(extname) && mimetypes.test(mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Images only!"), false);
  }
};

// ✅ Initialiser multer avec config
const upload = multer({ storage, fileFilter });

// ✅ Middleware d'upload d'une seule image
const uploadSingleImage = upload.single("image");

// POST route for image upload
router.post("/", (req, res) => {
  uploadSingleImage(req, res, (err) => {
    if (err) {
      // Handle different error types
      if (err.code === "LIMIT_FILE_SIZE") {
        return res.status(400).json({
          success: false,
          message: "File size exceeds 5MB limit",
        });
      }
      return res.status(400).json({
        success: false,
        message: err.message,
      });
    }

    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "No file uploaded",
      });
    }

    // Return consistent response with full URL
    res.status(200).json({
      success: true,
      message: "Image uploaded successfully",
      image: `/uploads/${req.file.filename}`, // Consistent path format
      filename: req.file.filename,
    });
  });
});

export default router;
