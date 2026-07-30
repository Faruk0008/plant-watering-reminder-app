const mongoose = require('mongoose');

const plantSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Plant name is required'],
    trim: true,
  },
  species: {
    type: String,
    trim: true,
    default: '',
  },
  lastWatered: {
    type: Date,
    required: true,
    default: Date.now,
  },
  wateringFrequencyDays: {
    type: Number,
    required: [true, 'Watering frequency is required'],
    min: [1, 'Watering frequency must be at least 1 day'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Plant', plantSchema);
