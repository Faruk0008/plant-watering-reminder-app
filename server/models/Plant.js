const mongoose = require('mongoose');

const wateringEventSchema = new mongoose.Schema({
  wateredAt: {
    type: Date,
    default: Date.now,
  },
}, { _id: true });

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
  wateringHistory: {
    type: [wateringEventSchema],
    default: [],
  },
  image: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Plant', plantSchema);
