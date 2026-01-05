require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const User = require('./models/user');
const Course = require('./models/course');
const Enrollment = require('./models/enrollment');
const fileRoutes = require('./routes/fileRoutes');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/files', fileRoutes);
// POST /api/files/upload route

app.get('/', (req, res) => {
  res.send('Skill Swap API is running...');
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
  process.env.MONGO_URI || 'mongodb://0.0.0.0/skill_swap';
console.log('DEBUG: URI loaded from .env:', MONGO_URI);
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ Mongoose: Initial connection successful.'))
  .catch(err => console.error('❌ Mongoose: Initial connection failed:', err.message));

const db = mongoose.connection;

db.on('error', (err) => {
    console.error('❌ Mongoose: Connection error after initial connect:', err);
});

db.on('disconnected', () => {
    console.warn('⚠️ Mongoose: Connection disconnected.');
});