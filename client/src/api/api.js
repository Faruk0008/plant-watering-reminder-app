const API_BASE = '/api/plants';

async function handleResponse(response) {
  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong');
  }
  return data;
}

// GET /api/plants — fetch all plants with computed status
export async function fetchPlants() {
  const response = await fetch(API_BASE);
  return handleResponse(response);
}

// POST /api/plants — create a new plant
export async function createPlant({ name, species, wateringFrequencyDays, image }) {
  const response = await fetch(API_BASE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, species, wateringFrequencyDays, image }),
  });
  return handleResponse(response);
}

// PUT /api/plants/:id/water — mark a plant as watered
export async function waterPlant(id) {
  const response = await fetch(`${API_BASE}/${id}/water`, {
    method: 'PUT',
  });
  return handleResponse(response);
}

// PUT /api/plants/:id — update plant details
export async function updatePlant(id, { name, species, wateringFrequencyDays, image }) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, species, wateringFrequencyDays, image }),
  });
  return handleResponse(response);
}

// DELETE /api/plants/:id — remove a plant
export async function deletePlant(id) {
  const response = await fetch(`${API_BASE}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(response);
}

// GET /api/plants/:id/history — fetch watering history for a plant
export async function fetchWateringHistory(id) {
  const response = await fetch(`${API_BASE}/${id}/history`);
  return handleResponse(response);
}
