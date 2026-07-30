import { useState } from 'react';

const PLANT_EMOJIS = ['🌿', '🌱', '🪴', '🌵', '🌻', '🌺', '🍀', '🌳', '🌲', '🌾', '🌷', '🌸'];

function getPlantEmoji(name) {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return PLANT_EMOJIS[Math.abs(hash) % PLANT_EMOJIS.length];
}

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function PlantCard({ plant, onWater, onEdit, onDelete }) {
  const [watering, setWatering] = useState(false);

  const statusClass =
    plant.status === 'overdue' ? 'overdue' : plant.status === 'due today' ? 'due' : 'ok';

  const badgeText =
    plant.status === 'overdue'
      ? `${Math.abs(plant.daysUntilNextWatering)}d overdue`
      : plant.status === 'due today'
        ? 'Due today'
        : `${plant.daysUntilNextWatering}d remaining`;

  async function handleWater() {
    setWatering(true);
    try {
      await onWater(plant._id);
    } finally {
      setWatering(false);
    }
  }

  return (
    <div className={`plant-card plant-card--${statusClass}`} id={`plant-card-${plant._id}`}>
      <div className="plant-card__header">
        <div className="plant-card__info">
          <h2 className="plant-card__name">
            <span className="plant-card__name-emoji">{getPlantEmoji(plant.name)}</span>
            {plant.name}
          </h2>
          {plant.species && (
            <p className="plant-card__species">{plant.species}</p>
          )}
        </div>
        <span className={`badge badge--${statusClass}`}>
          <span className="badge__dot" />
          {badgeText}
        </span>
      </div>

      <div className="plant-card__details">
        <div className="plant-card__detail">
          <span className="plant-card__detail-label">Last Watered</span>
          <span className="plant-card__detail-value">{formatDate(plant.lastWatered)}</span>
        </div>
        <div className="plant-card__detail">
          <span className="plant-card__detail-label">Frequency</span>
          <span className="plant-card__detail-value">Every {plant.wateringFrequencyDays}d</span>
        </div>
        <div className="plant-card__detail">
          <span className="plant-card__detail-label">Days Since Watered</span>
          <span className={`plant-card__detail-value${plant.status === 'overdue' ? ' plant-card__detail-value--overdue' : plant.status === 'due today' ? ' plant-card__detail-value--due' : ''}`}>
            {plant.daysSinceWatered}d ago
          </span>
        </div>
        <div className="plant-card__detail">
          <span className="plant-card__detail-label">Next Watering</span>
          <span className={`plant-card__detail-value${plant.status === 'overdue' ? ' plant-card__detail-value--overdue' : plant.status === 'due today' ? ' plant-card__detail-value--due' : ''}`}>
            {plant.daysUntilNextWatering < 0
              ? `${Math.abs(plant.daysUntilNextWatering)}d ago`
              : plant.daysUntilNextWatering === 0
                ? 'Today!'
                : `In ${plant.daysUntilNextWatering}d`}
          </span>
        </div>
      </div>

      <div className="plant-card__actions">
        <button
          className="btn btn--water"
          onClick={handleWater}
          disabled={watering}
          id={`water-btn-${plant._id}`}
        >
          {watering ? '💧 Watering…' : '💧 Water Me'}
        </button>
        <div className="plant-card__actions-right">
          <button
            className="btn btn--ghost"
            onClick={() => onEdit(plant)}
            id={`edit-btn-${plant._id}`}
          >
            ✏️ Edit
          </button>
          <button
            className="btn btn--danger"
            onClick={() => onDelete(plant)}
            id={`delete-btn-${plant._id}`}
          >
            🗑️
          </button>
        </div>
      </div>
    </div>
  );
}
