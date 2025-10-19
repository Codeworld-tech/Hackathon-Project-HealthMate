const mongoose = require('mongoose');

const reportSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  originalName: { type: String },
  fileUrl: { type: String, required: true },
  fileType: { type: String, default: '' }, 
  uploadedAt: { type: Date, default: Date.now },
  aiSummary: { type: Object, default: null } 
});

module.exports = mongoose.model('Report', reportSchema);
