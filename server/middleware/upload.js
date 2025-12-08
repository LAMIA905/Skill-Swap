const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// 1. Configure Cloudinary using environment variables
// Ensure these keys are stored securely in your .env file!
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// 2. Define the storage engine using multer-storage-cloudinary
const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    // Optional: Specify the folder name inside your Cloudinary account
    folder: 'mern_share_app_uploads',
    
    // Optional: Determine the public ID (filename on Cloudinary)
    // We use the current timestamp plus the original filename to ensure uniqueness
    public_id: (req, file) => {
      // Clean up filename: replace spaces with dashes, convert to lowercase
      const filename = file.originalname.split('.')[0].replace(/\s/g, '-').toLowerCase();
      return `${Date.now()}-${filename}`;
    },

    // Optional: Determine the file format (e.g., convert all images to png)
    // Leaving this out preserves the original format.
    // format: async (req, file) => 'png', 
  },
});

// 3. Create the Multer upload instance
// Multer will now use the CloudinaryStorage engine instead of local disk storage.
const upload = multer({ 
  storage: storage,
  // Optional: Set file size limits (e.g., 5MB limit)
  limits: { 
    fileSize: 5 * 1024 * 1024 
  }
});

module.exports = upload;