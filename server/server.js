// server.js
require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const router = express.Router();
const User = require('./models/user');
const Course = require('./models/course');
const Enrollment = require('./models/enrollment');
const fileRoutes = require('./routes/fileRoutes');
const upload = require('./middleware/upload'); // Assuming this path is correct
const File = require('./models/File');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/files', fileRoutes);
// POST /api/files/upload route
router.post('/upload', upload.single('file'), async (req, res) => {
    try {
        // 1. Multer/Cloudinary has finished uploading the file
        // The result is in req.file. 
        // req.file.path holds the secure Cloudinary URL.
        
        const { originalname, size } = req.file; 
        const { path: cloudinaryUrl } = req.file;

        // 2. Generate a unique sharing token (You'll need a utility function for this)
        const sharingToken = generateRandomToken(); 

        // 3. Save file metadata to the database
        const newFile = new File({
            name: originalname,
            size: size, // size in bytes
            url: cloudinaryUrl,
            sharingToken: sharingToken,
            // ... any other fields like user, mimetype
        });

        await newFile.save();

        // 4. Send success response back to the client
        res.status(201).json({ 
            message: 'File uploaded successfully!', 
            file: newFile,
            sharingLink: `${req.headers.origin}/share/${sharingToken}`
        });

    } catch (error) {
        // If an error happens here (e.g., database failure), the server crashes or sends a 500 error.
        console.error('Upload route error:', error);
        res.status(500).json({ message: 'Server error during upload.' });
    }
});
// Root route
app.get('/', (req, res) => {
  res.send('Skill Swap API is running...');
});
router.get('/', async (req, res) => {
    try {
        // Assume 'File' is your Mongoose model
        const files = await File.find({}); 
        res.status(200).json(files);
    } catch (error) {
        console.error('Error fetching files:', error);
        // This is the error that the client's FileView.js catches
        res.status(500).json({ message: 'Error fetching files from database.' }); 
    }
});
// ======== REMOVE TEST ROUTES LATER ========

// Test route: create fake user
app.get('/test-create-user', async (req, res) => {
  try {
    const user = new User({
      name: 'Test User',
      email: 'testuser@example.com',
      passwordHash: 'fakehash123',
      skills: ['JavaScript', 'React'],
      bio: 'I love learning and teaching!',
      points: 100,
    });

    const savedUser = await user.save();
    res.json(savedUser);
  } catch (err) {
    res.status(500).json({ message: 'Error creating user', error: err.message });
  }
});

// Test route: create course + enrollment
app.get('/test-create-course', async (req, res) => {
  try {
    const instructor = await User.findOne({ email: 'testuser@example.com' });

    if (!instructor) {
      return res.status(404).json({ message: 'Test user not found' });
    }

    const course = new Course({
      title: 'Intro to Skill Swap',
      description: 'Learn how to use the Skill Swap platform effectively.',
      category: 'Education',
      skillLevel: 'beginner',
      pricePoints: 50,
      isSwapEligible: true,
      instructor: instructor._id,
      enrollmentType: 'paid',
    });

    const savedCourse = await course.save();

    const enrollment = new Enrollment({
      student: instructor._id,
      course: savedCourse._id,
      status: 'enrolled',
      progress: 0,
    });

    const savedEnrollment = await enrollment.save();

    res.json({ course: savedCourse, enrollment: savedEnrollment });
  } catch (err) {
    res.status(500).json({ message: 'Error creating course/enrollment', error: err.message });
  }
});

// ======== CONNECT TO MONGODB ========
const PORT = process.env.PORT || 5000;
const MONGO_URI =
  process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skill_swap';

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
  });
