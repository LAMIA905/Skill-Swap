const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid'); 

const FileSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  externalUrl: {
    type: String,
    required: true,
  },
  size: {
    type: Number,
    required: true,
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true, 
  },
  
  sharingToken: {
    type: String,
    required: true,
    unique: true,
    default: () => uuidv4().replace(/-/g, ''), 
  },
  
  mimeType: {
    type: String,
    required: true,
  },

  uploadDate: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('File', FileSchema);