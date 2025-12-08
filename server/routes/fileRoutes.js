const express = require('express');
const router = express.Router(); 

const upload = require('../middleware/upload');
const { 
  uploadFile, 
  getFiles, 
  getFileByToken // For the sharing link
} = require('../controllers/fileController');

// Route 1: POST /api/files/upload
// Uses upload.single('file') middleware to handle the file upload
router.post('/upload', upload.single('file'), uploadFile);

// Route 2: GET /api/files/
// Retrieves the list of file metadata
router.get('/', getFiles);

// Route 3: GET /api/files/share/:token
// Handles the public sharing link by redirecting to the external URL
router.get('/share/:token', getFileByToken);

module.exports = router;