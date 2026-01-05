// models/course.js
const mongoose = require('mongoose');

const courseSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },

    description: { type: String, required: true },

    category: { type: String, trim: true },

    skillLevel: {
      type: String,
      enum: ['beginner', 'intermediate', 'advanced'],
      default: 'beginner',
    },

    pricePoints: { type: Number, default: 0 },

    isSwapEligible: { type: Boolean, default: false },

    instructor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },

    enrollmentType: {
      type: String,
      enum: ['free', 'paid', 'swap'],
      default: 'free',
    },

    ratingAverage: { type: Number, default: 0 },

    totalRatings: { type: Number, default: 0 },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Course', courseSchema);
