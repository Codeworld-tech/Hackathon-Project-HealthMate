const express = require('express');
const router = express.Router();
const multer = require('multer');
const fs = require('fs');
const path = require('path');
const cloudinary = require('../cloudinaryConfig');
const Report = require('../models/Report');
// const auth = require('../middleware/auth');


const upload = multer({ dest: 'uploads/' });


router.post('/upload',upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ msg: 'No file uploaded' });

    const localPath = req.file.path; 
    
    const result = await cloudinary.uploader.upload(localPath, { resource_type: "auto" });

    
    fs.unlink(localPath, (err) => {
      if (err) console.warn('Temp file remove error:', err);
    });

   
    const report = new Report({
      userId: "000000000000000000000000",
      originalName: req.file.originalname,
      fileUrl: result.secure_url,
      fileType: req.file.mimetype,
      aiSummary: null 
    });

    await report.save();

    res.json({ ok: true, report });
  } catch (err) {
    console.error('Upload error:', err);
    res.status(500).json({ msg: 'Server error during upload' });
  }
});

module.exports = router;
