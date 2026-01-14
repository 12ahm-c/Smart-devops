const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../Controllers/authController');
const multer = require('multer');

// Multer لإدارة رفع الملفات
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads'); // مجلد حفظ الصور
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});

const upload = multer({ storage });

// Signup مع رفع صورة
router.post('/signup', upload.single('avatar'), registerUser);

// Login
router.post('/login', express.json(), loginUser);

module.exports = router;