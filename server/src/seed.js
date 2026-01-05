
import 'dotenv/config';
import mongoose from 'mongoose';

import User from "./models/user.js";
import Course from "./models/course.js";
import Enrollment from "./models/enrollment.js";


const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/skill_swap';

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('🌱 Connected to MongoDB');

    await User.deleteMany({});
    await Course.deleteMany({});
    await Enrollment.deleteMany({});
    console.log('🗑 Old data cleared');

    // =============== USERS (BANGLADESH 🇧🇩) ===============
    const users = await User.create([
      { name: 'Rahim Uddin', email: 'rahim@example.com', password: 'password123', skills: ['Java', 'Spring'], bio: 'Software Engineer from Dhaka', points: 5000 },
      { name: 'Karim Hossain', email: 'karim@example.com', password: 'password123', skills: ['Python', 'Django'], bio: 'Backend Developer, Chittagong', points: 4500 },
      { name: 'Fatema Begum', email: 'fatema@example.com', password: 'password123', skills: ['PHP', 'Laravel'], bio: 'Full Stack Developer', points: 6000 },
      { name: 'Sadia Rahman', email: 'sadia@example.com', password: 'password123', skills: ['Graphics', 'Illustrator'], bio: 'Graphics Designer', points: 7000 },
      { name: 'Alif Hasan', email: 'alif@example.com', password: 'password123', skills: ['UI/UX', 'Figma'], bio: 'Creative UI/UX Designer', points: 8000 },
      { name: 'Tania Akter', email: 'tania@example.com', password: 'password123', skills: ['React', 'Node.js'], bio: 'Web Developer', points: 5500 },
      { name: 'Shakil Ahmed', email: 'shakil@example.com', password: 'password123', skills: ['JavaScript', 'Next.js'], bio: 'MERN Developer', points: 3800 },
      { name: 'Nafisa Jahan', email: 'nafisa@example.com', password: 'password123', skills: ['HTML', 'CSS'], bio: 'Front-end Learner', points: 2200 },
      { name: 'Talha Mahmud', email: 'talha@example.com', password: 'password123', skills: ['C++', 'Java'], bio: 'Competitive Programmer', points: 8000 },
      { name: 'Azim Chowdhury', email: 'azim@example.com', password: 'password123', skills: ['Flutter', 'Dart'], bio: 'Mobile App Developer', points: 6500 },
      { name: 'Rafsan Islam', email: 'rafsan@example.com', password: 'password123', skills: ['Kotlin'], bio: 'Android Developer', points: 6000 },
      { name: 'Hasina Akter', email: 'hasina@example.com', password: 'password123', skills: ['WordPress'], bio: 'WordPress Expert', points: 4300 },
      { name: 'Joynal Abedin', email: 'joynal@example.com', password: 'password123', skills: ['Ethical Hacking'], bio: 'Cyber Security Expert', points: 10000 },
      { name: 'Lamia Hoque', email: 'lamia@example.com', password: 'password123', skills: ['SEO', 'Content Writing'], bio: 'Digital Marketer', points: 3000 },
      { name: 'Bishal Rana', email: 'bishal@example.com', password: 'password123', skills: ['Video Editing'], bio: 'YouTube Video Editor', points: 6500 },
      { name: 'Sumaiya Noor', email: 'sumaiya@example.com', password: 'password123', skills: ['Data Science'], bio: 'ML Enthusiast', points: 9500 },
      { name: 'Tanvir Rahman', email: 'tanvir@example.com', password: 'password123', skills: ['Blockchain'], bio: 'Blockchain Engineer', points: 14000 },
      { name: 'Arman Hossain', email: 'arman@example.com', password: 'password123', skills: ['DevOps'], bio: 'DevOps Engineer', points: 12000 },
      { name: 'Mehedi Hasan', email: 'mehedi@example.com', password: 'password123', skills: ['C#', '.NET'], bio: 'Software Engineer', points: 4000 },
      { name: 'Nusrat Jahan', email: 'nusrat@example.com', password: 'password123', skills: ['Data Entry'], bio: 'Freelancer', points: 1800 }
    ]);

    console.log('👤 20 Bangladeshi Users Seeded');

    // ================== COURSES (BANGLADESHI THEMES 🇧🇩) ==================
   const courses = await Course.create([
  { title: 'Java Programming in Bangla', description: 'Learn Java programming from basics in Bangla with practical examples.', category: 'Programming', skillLevel: 'beginner', pricePoints: 10, isSwapEligible: true, instructor: users[0]._id, enrollmentType: 'paid' },

  { title: 'Django Web Development Bangla Course', description: 'Build dynamic websites using Django and Python frameworks.', category: 'Web Development', skillLevel: 'intermediate', pricePoints: 15, isSwapEligible: false, instructor: users[1]._id, enrollmentType: 'paid' },

  { title: 'Laravel Masterclass Bangladesh', description: 'Advanced PHP Laravel development for real-world applications.', category: 'Web Development', skillLevel: 'advanced', pricePoints: 20, isSwapEligible: true, instructor: users[2]._id, enrollmentType: 'swap' },

  { title: 'Graphics Design for Freelancers BD', description: 'Learn graphic design skills targeted for freelance marketplaces.', category: 'Design', skillLevel: 'beginner', pricePoints: 8, isSwapEligible: true, instructor: users[3]._id, enrollmentType: 'free' },

  { title: 'UI/UX Professional Bangla Course', description: 'Master UI/UX design using Figma and create industry level designs.', category: 'Design', skillLevel: 'intermediate', pricePoints: 12, isSwapEligible: false, instructor: users[4]._id, enrollmentType: 'paid' },

  { title: 'React & Node MERN Stack Bangladesh', description: 'Full MERN stack development focusing on industry standards.', category: 'Programming', skillLevel: 'advanced', pricePoints: 18, isSwapEligible: true, instructor: users[5]._id, enrollmentType: 'paid' },

  { title: 'Next.js Crash Course BD Edition', description: 'Learn to develop lightning-fast websites using Next.js.', category: 'Web Development', skillLevel: 'intermediate', pricePoints: 10, isSwapEligible: true, instructor: users[6]._id, enrollmentType: 'swap' },

  { title: 'HTML & CSS Complete Course (Bangla)', description: 'Start web design from scratch using HTML5 and CSS3.', category: 'Web Development', skillLevel: 'beginner', pricePoints: 5, isSwapEligible: true, instructor: users[7]._id, enrollmentType: 'free' },

  { title: 'Competitive Programming with C++ (Bangla)', description: 'Prepare for ICPC level contests with problem-solving techniques.', category: 'Programming', skillLevel: 'advanced', pricePoints: 25, isSwapEligible: false, instructor: users[8]._id, enrollmentType: 'paid' },

  { title: 'Flutter App Development Bangladesh', description: 'Build cross-platform mobile applications using Flutter & Dart.', category: 'Mobile Development', skillLevel: 'intermediate', pricePoints: 15, isSwapEligible: true, instructor: users[9]._id, enrollmentType: 'swap' },

  { title: 'Android App Development with Kotlin', description: 'Learn mobile app development in Kotlin for Android platforms.', category: 'Mobile Development', skillLevel: 'beginner', pricePoints: 8, isSwapEligible: true, instructor: users[10]._id, enrollmentType: 'paid' },

  { title: 'WordPress Website Development Bangladesh', description: 'Create professional websites using WordPress CMS.', category: 'Web Development', skillLevel: 'beginner', pricePoints: 6, isSwapEligible: true, instructor: users[11]._id, enrollmentType: 'free' },

  { title: 'Cyber Security (Ethical Hacking) BD Edition', description: 'Learn ethical hacking fundamentals and cyber security basics.', category: 'Security', skillLevel: 'advanced', pricePoints: 30, isSwapEligible: false, instructor: users[12]._id, enrollmentType: 'paid' },

  { title: 'Digital Marketing for Bangladesh', description: 'Learn SEO, Facebook marketing, and freelance brand promotion.', category: 'Marketing', skillLevel: 'beginner', pricePoints: 7, isSwapEligible: true, instructor: users[13]._id, enrollmentType: 'swap' },

  { title: 'YouTube Video Editing with Premiere Pro', description: 'Learn professional video editing for YouTube and social media.', category: 'Media', skillLevel: 'intermediate', pricePoints: 9, isSwapEligible: true, instructor: users[14]._id, enrollmentType: 'paid' },

  { title: 'Data Science with Python (Bangla)', description: 'Hands-on machine learning using Python and data tools.', category: 'AI & ML', skillLevel: 'advanced', pricePoints: 22, isSwapEligible: false, instructor: users[15]._id, enrollmentType: 'paid' },

  { title: 'Blockchain Technology in Bangladesh', description: 'Understand crypto, blockchain use cases, and smart contracts.', category: 'Blockchain', skillLevel: 'advanced', pricePoints: 40, isSwapEligible: false, instructor: users[16]._id, enrollmentType: 'paid' },

  { title: 'DevOps & Cloud (Bangla)', description: 'Learn Docker, CI/CD, and cloud automation with AWS.', category: 'Cloud', skillLevel: 'advanced', pricePoints: 35, isSwapEligible: false, instructor: users[17]._id, enrollmentType: 'paid' },

  { title: 'ASP.NET & C# Development BD', description: 'Develop applications using Microsoft .NET and C#.', category: 'Programming', skillLevel: 'intermediate', pricePoints: 18, isSwapEligible: true, instructor: users[18]._id, enrollmentType: 'paid' },

  { title: 'Freelance Data Entry & Excel Training', description: 'Start a freelancing career with Excel and data entry skills.', category: 'Freelancing', skillLevel: 'beginner', pricePoints: 4, isSwapEligible: true, instructor: users[19]._id, enrollmentType: 'free' }
]);

    console.log('📚 20 Courses Seeded');

    // 👉 We won't add enrollments yet (will be created by real users during app use)

    console.log('🎉 Bangladesh-themed Database Seeding Complete 🇧🇩');
    process.exit();

  } catch (err) {
    console.error('❌ Seeding error:', err);
    process.exit(1);
  }
}

seedDatabase();
