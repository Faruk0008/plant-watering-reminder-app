import { useState, useEffect } from 'react';

export default function PlantForm({ onSubmit, onClose, initialData }) {
  const isEditing = Boolean(initialData);

  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [wateringFrequencyDays, setWateringFrequencyDays] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setSpecies(initialData.species || '');
      setWateringFrequencyDays(String(initialData.wateringFrequencyDays || ''));
    }
  }, [initialData]);

  async function handleSubmit(e) {
    e.preventDefault();
    if (!name.trim() || !wateringFrequencyDays) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        species: species.trim(),
        wateringFrequencyDays: Number(wateringFrequencyDays),
      });
      onClose();
    } catch {
      setSubmitting(false);
    }
  }

  // Close on Escape key
  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} id="plant-form-overlay">
      <div className="modal" onClick={(e) => e.stopPropagation()} id="plant-form-modal">
        <h2 className="modal__title">
          {isEditing ? '✏️' : '🌱'} {isEditing ? 'Edit Plant' : 'Add New Plant'}
        </h2>
        <p className="modal__subtitle">
          {isEditing
            ? 'Update your plant\'s details below.'
            : 'Add a new green friend to your collection.'}
        </p>

        <form onSubmit={handleSubmit} id="plant-form">
          <div className="form-group">
            <label className="form-group__label" htmlFor="plant-name">
              Plant Name *
            </label>
            <input
              className="form-group__input"
              id="plant-name"
              type="text"
              placeholder="e.g., Monstera Deliciosa"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <label className="form-group__label" htmlFor="plant-species">
              Species
            </label>
            <input
              className="form-group__input"
              id="plant-species"
              type="text"
              placeholder="e.g., Araceae"
              value={species}
              onChange={(e) => setSpecies(e.target.value)}
            />
            <p className="form-group__hint">Optional — helps identify your plant</p>
          </div>

          <div className="form-group">
            <label className="form-group__label" htmlFor="plant-frequency">
              Watering Frequency (days) *
            </label>
            <input
              className="form-group__input"
              id="plant-frequency"
              type="number"
              min="1"
              max="365"
              placeholder="e.g., 7 for weekly"
              value={wateringFrequencyDays}
              onChange={(e) => setWateringFrequencyDays(e.target.value)}
              required
            />
            <p className="form-group__hint">How many days between each watering</p>
          </div>

          <div className="modal__actions">
            <button
              type="button"
              className="btn btn--modal-secondary"
              onClick={onClose}
              id="plant-form-cancel"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn--modal-primary"
              disabled={submitting || !name.trim() || !wateringFrequencyDays}
              id="plant-form-submit"
            >
              {submitting
                ? 'Saving…'
                : isEditing
                  ? '✅ Save Changes'
                  : '🌱 Add Plant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
