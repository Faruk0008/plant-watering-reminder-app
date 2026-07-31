import { useState } from 'react';
import { Leaf, Droplets, Clock, Pencil, Trash2 } from 'lucide-react';
import WateringProgressRing from './WateringProgressRing';
import WateringHistory from './WateringHistory';

function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function PlantCard({ plant, onWater, onEdit, onDelete }) {
  const [watering, setWatering] = useState(false);
  const [showHistory, setShowHistory] = useState(false);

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
    <>
      <div className={`plant-card plant-card--${statusClass}`} id={`plant-card-${plant._id}`}>
        {/* Card Image — only shown if plant has an image */}
        {plant.image && (
          <div className="plant-card__hero">
            <img
              src={plant.image}
              alt={plant.name}
              className="plant-card__image"
            />
          </div>
        )}

        <div className="plant-card__body">
          <div className="plant-card__header">
            <div className="plant-card__info">
              {/* Small icon thumb when no image */}
              {!plant.image && (
                <div className="plant-card__thumb">
                  <Leaf size={20} />
                </div>
              )}
              <div className="plant-card__name-block">
                <h2 className="plant-card__name">
                  {plant.name}
                </h2>
                {plant.species && (
                  <p className="plant-card__species">{plant.species}</p>
                )}
              </div>
            </div>
            <WateringProgressRing
              progress={plant.progress || 0}
              status={plant.status}
            />
          </div>

          <div className="plant-card__status-row">
            <span className={`status-indicator status-indicator--${statusClass}`}>
              <span className="status-indicator__dot" />
              {badgeText}
            </span>
            {plant.historyCount > 0 && (
              <span className="plant-card__history-count">
                {plant.historyCount} watering{plant.historyCount !== 1 ? 's' : ''}
              </span>
            )}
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
                    ? 'Today'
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
              <Droplets size={14} />
              {watering ? 'Watering...' : 'Water'}
            </button>
            <button
              className="btn btn--ghost"
              onClick={() => setShowHistory(true)}
              id={`history-btn-${plant._id}`}
              title="View watering history"
            >
              <Clock size={14} />
            </button>
            <div className="plant-card__actions-right">
              <button
                className="btn btn--ghost"
                onClick={() => onEdit(plant)}
                id={`edit-btn-${plant._id}`}
                title="Edit plant"
              >
                <Pencil size={14} />
              </button>
              <button
                className="btn btn--danger"
                onClick={() => onDelete(plant)}
                id={`delete-btn-${plant._id}`}
                title="Delete plant"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Watering History Modal */}
      {showHistory && (
        <WateringHistory
          plantId={plant._id}
          plantName={plant.name}
          onClose={() => setShowHistory(false)}
        />
      )}
    </>
  );
}
