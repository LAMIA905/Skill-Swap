const File = require('../models/File');

const generateRandomToken = () => {
    return require('crypto').randomBytes(15).toString('hex');
};

exports.uploadFile = async (req, res) => {
    if (!req.file) {
        return res.status(400).json({ message: 'File upload failed or no file selected.' });
    }

    const { originalname, size, mimetype, path } = req.file;

    try {
        const TEMP_USER_ID = '60c72b229f1b2c3d4e5f6a7b'; 
        
        const sharingToken = generateRandomToken();

        const newFile = new File({
            name: originalname,
            externalUrl: path, 
            size: size,
            mimeType: mimetype,
            owner: TEMP_USER_ID, 
            sharingToken: sharingToken, 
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

exports.getFiles = async (req, res) => {
  try {
    const files = await File.find({}); 
    res.status(200).json(files); 
  } catch (err) {
    console.error('Error fetching files from database:', err); 
    res.status(500).json({ message: 'Error fetching files from database.' });
  }
};

exports.getFileByToken = async (req, res) => {
    const { token } = req.params;

    try {
        const file = await File.findOne({ sharingToken: token });

        if (!file) {
            return res.status(404).json({ message: 'File not found or link expired.' });
        }

        res.redirect(file.externalUrl);

    } catch (error) {
        console.error('Error retrieving file by token:', error);
        res.status(500).json({ message: 'Internal server error while retrieving file.' });
    }
};