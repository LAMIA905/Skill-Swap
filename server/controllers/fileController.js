const File = require('../models/File');

// 1. Missing Function: Handles saving file metadata after successful upload
exports.uploadFile = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'File upload failed or no file selected.' });
    }

    const { originalname, size, mimetype, path } = req.file;

    try {
        // NOTE: Replace TEMP_USER_ID with a real user ID from your auth system
        const TEMP_USER_ID = '60c72b229f1b2c3d4e5f6a7b'; 

        const newFile = new File({
            name: originalname,
            externalUrl: path, // The Cloudinary URL
            size: size,
            mimeType: mimetype,
            owner: TEMP_USER_ID, 
        });

        const savedFile = await newFile.save();

        res.status(201).json({
            message: 'File uploaded and metadata saved successfully!',
            file: savedFile,
            sharingLink: `/share/${savedFile.sharingToken}`
        });

    } catch (error) {
        console.error('Database save error:', error);
        res.status(500).json({ message: 'Error saving file metadata to the database.' });
    }
};

// 2. Existing Function: Fetches file metadata for the FileView component
exports.getFiles = async (req, res) => {
  try {
    // Find all files in the database
    const files = await File.find({}); 
    res.json(files);
  } catch (err) {
    res.status(500).json({ message: 'Error fetching files.' });
  }
};

// 3. Missing Function: Handles the public sharing link
exports.getFileByToken = async (req, res) => {
    const { token } = req.params;

    try {
        const file = await File.findOne({ sharingToken: token });

        if (!file) {
            return res.status(404).json({ message: 'File not found or link expired.' });
        }

        // Redirects the user directly to the external file URL
        res.redirect(file.externalUrl);

    } catch (error) {
        res.status(500).json({ message: 'Internal server error while retrieving file.' });
    }
};