const cloudinary = require('cloudinary').v2;
const { CloudinaryStorage } = require('multer-storage-cloudinary');
const multer = require('multer');

// Log configuration to ensure environment variables are loaded
/*console.log('Cloudinary Config Check:', {
    cloud_name: cloudinary.config().cloud_name,
    api_key: cloudinary.config().api_key // Check if the API Key is present
});*/

// Use the Admin API to ping the Cloudinary server
cloudinary.api.ping()
  .then(result => {
    if (result.status === 'ok') {
      console.log('✅ Cloudinary Connection OK: Ping Successful');
    } else {
      console.error('⚠️ Cloudinary Ping Failed:', result);
    }
  })
  .catch(error => {
    // This catches errors like "Authentication required" if credentials are wrong
    console.error('❌ Cloudinary Connection Error. Check API keys and secrets in .env:', error.message);
  });
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const storage = new CloudinaryStorage({
  cloudinary: cloudinary,
  params: {
    folder: 'mern_share_app_uploads',
    
    public_id: (req, file) => {
      const filename = file.originalname.split('.')[0].replace(/\s/g, '-').toLowerCase();
      return `${Date.now()}-${filename}`;
    },

  },
});

const upload = multer({ 
  storage: storage,
  limits: { 
    fileSize: 10 * 1024 * 1024 
  }
});

module.exports = upload;