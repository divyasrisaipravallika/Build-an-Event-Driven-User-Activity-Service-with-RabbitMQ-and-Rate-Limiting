const mongoose = require('mongoose');

module.exports = mongoose.model('Activity', new mongoose.Schema({
  id: { type: String, unique: true },
  userId: String,
  eventType: String,
  timestamp: Date,
  processedAt: { type: Date, default: Date.now },
  payload: Object
}));
