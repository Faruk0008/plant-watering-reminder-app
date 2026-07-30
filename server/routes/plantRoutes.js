const express = require('express');
const router = express.Router();
const {
  getAllPlants,
  createPlant,
  waterPlant,
  updatePlant,
  deletePlant,
  getWateringHistory,
} = require('../controllers/plantController');

// GET    /api/plants          — list all plants with status
router.get('/', getAllPlants);

// POST   /api/plants          — add a new plant
router.post('/', createPlant);

// GET    /api/plants/:id/history — get watering history
router.get('/:id/history', getWateringHistory);

// PUT    /api/plants/:id/water — mark as watered today
router.put('/:id/water', waterPlant);

// PUT    /api/plants/:id      — edit plant details
router.put('/:id', updatePlant);

// DELETE /api/plants/:id      — remove a plant
router.delete('/:id', deletePlant);

module.exports = router;

