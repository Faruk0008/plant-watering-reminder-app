const Plant = require('../models/Plant');

// Helper: compute watering status fields for a plant document
function computeStatus(plant) {
  const now = new Date();
  const lastWatered = new Date(plant.lastWatered);
  const diffMs = now.getTime() - lastWatered.getTime();
  const daysSinceWatered = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const daysUntilNextWatering = plant.wateringFrequencyDays - daysSinceWatered;

  let status;
  if (daysUntilNextWatering < 0) {
    status = 'overdue';
  } else if (daysUntilNextWatering === 0) {
    status = 'due today';
  } else {
    status = 'ok';
  }

  // Progress percentage (0 = just watered, 100 = due now, >100 = overdue)
  const progress = Math.min(
    Math.round((daysSinceWatered / plant.wateringFrequencyDays) * 100),
    150
  );

  const plantObj = plant.toObject();
  // Exclude wateringHistory from the main listing to keep responses lightweight
  const { wateringHistory, ...plantWithoutHistory } = plantObj;

  return {
    ...plantWithoutHistory,
    daysSinceWatered,
    daysUntilNextWatering,
    status,
    progress,
    historyCount: wateringHistory ? wateringHistory.length : 0,
  };
}

// GET /api/plants — return all plants with computed status
const getAllPlants = async (req, res) => {
  try {
    const plants = await Plant.find().sort({ createdAt: -1 });
    const plantsWithStatus = plants.map(computeStatus);
    res.json(plantsWithStatus);
  } catch (error) {
    console.error('Error fetching plants:', error.message);
    res.status(500).json({ message: 'Server error while fetching plants' });
  }
};

// POST /api/plants — create a new plant
const createPlant = async (req, res) => {
  try {
    const { name, species, wateringFrequencyDays, image } = req.body;

    if (!name || !wateringFrequencyDays) {
      return res.status(400).json({ message: 'Name and watering frequency are required' });
    }

    const plant = await Plant.create({
      name,
      species: species || '',
      wateringFrequencyDays,
      image: image || '',
      wateringHistory: [{ wateredAt: new Date() }],
    });

    res.status(201).json(computeStatus(plant));
  } catch (error) {
    console.error('Error creating plant:', error.message);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error while creating plant' });
  }
};

// PUT /api/plants/:id/water — mark a plant as watered today and log to history
const waterPlant = async (req, res) => {
  try {
    const now = new Date();
    const plant = await Plant.findByIdAndUpdate(
      req.params.id,
      {
        lastWatered: now,
        $push: { wateringHistory: { wateredAt: now } },
      },
      { new: true }
    );

    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    res.json(computeStatus(plant));
  } catch (error) {
    console.error('Error watering plant:', error.message);
    res.status(500).json({ message: 'Server error while watering plant' });
  }
};

// PUT /api/plants/:id — update plant details
const updatePlant = async (req, res) => {
  try {
    const { name, species, wateringFrequencyDays, image } = req.body;
    const updateData = {};

    if (name !== undefined) updateData.name = name;
    if (species !== undefined) updateData.species = species;
    if (wateringFrequencyDays !== undefined) updateData.wateringFrequencyDays = wateringFrequencyDays;
    if (image !== undefined) updateData.image = image;

    const plant = await Plant.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    res.json(computeStatus(plant));
  } catch (error) {
    console.error('Error updating plant:', error.message);
    if (error.name === 'ValidationError') {
      return res.status(400).json({ message: error.message });
    }
    res.status(500).json({ message: 'Server error while updating plant' });
  }
};

// DELETE /api/plants/:id — remove a plant
const deletePlant = async (req, res) => {
  try {
    const plant = await Plant.findByIdAndDelete(req.params.id);

    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    res.json({ message: 'Plant removed successfully', id: req.params.id });
  } catch (error) {
    console.error('Error deleting plant:', error.message);
    res.status(500).json({ message: 'Server error while deleting plant' });
  }
};

// GET /api/plants/:id/history — return watering history for a plant
const getWateringHistory = async (req, res) => {
  try {
    const plant = await Plant.findById(req.params.id).select('name wateringHistory');

    if (!plant) {
      return res.status(404).json({ message: 'Plant not found' });
    }

    // Sort history most recent first
    const history = (plant.wateringHistory || [])
      .map((entry) => ({ _id: entry._id, wateredAt: entry.wateredAt }))
      .sort((a, b) => new Date(b.wateredAt) - new Date(a.wateredAt));

    res.json({ name: plant.name, history });
  } catch (error) {
    console.error('Error fetching watering history:', error.message);
    res.status(500).json({ message: 'Server error while fetching watering history' });
  }
};

module.exports = {
  getAllPlants,
  createPlant,
  waterPlant,
  updatePlant,
  deletePlant,
  getWateringHistory,
};
