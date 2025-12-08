const express = require('express');
const router = express.Router(); 

const upload = require('../middleware/upload');

const { 
  uploadFile, 
  getFiles,
  getFileByToken 
} = require('../controllers/fileController');

router.post('/upload', upload.single('file'), uploadFile); 

router.get('/', getFiles); 

router.get('/share/:token', getFileByToken);

module.exports = router;