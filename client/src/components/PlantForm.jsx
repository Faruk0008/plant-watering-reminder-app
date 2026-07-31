import { useState, useEffect, useRef } from 'react';
import { ImagePlus, X, AlertCircle } from 'lucide-react';

export default function PlantForm({ onSubmit, onClose, initialData }) {
  const isEditing = Boolean(initialData);

  const [name, setName] = useState('');
  const [species, setSpecies] = useState('');
  const [wateringFrequencyDays, setWateringFrequencyDays] = useState('');
  const [image, setImage] = useState('');
  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const fileInputRef = useRef(null);

  useEffect(() => {
    if (initialData) {
      setName(initialData.name || '');
      setSpecies(initialData.species || '');
      setWateringFrequencyDays(String(initialData.wateringFrequencyDays || ''));
      if (initialData.image) {
        setImage(initialData.image);
        setImagePreview(initialData.image);
      }
    }
  }, [initialData]);

  function validate() {
    const newErrors = {};
    if (!name.trim()) newErrors.name = 'Plant name is required';
    if (!wateringFrequencyDays || Number(wateringFrequencyDays) < 1) {
      newErrors.wateringFrequencyDays = 'Watering frequency must be at least 1 day';
    }
    return newErrors;
  }

  function handleBlur(field) {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setErrors(validate());
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    setTouched({ name: true, wateringFrequencyDays: true });

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await onSubmit({
        name: name.trim(),
        species: species.trim(),
        wateringFrequencyDays: Number(wateringFrequencyDays),
        image,
      });
      onClose();
    } catch {
      setSubmitting(false);
    }
  }

  function handleImageChange(e) {
    const file = e.target.files?.[0];
    if (!file) return;

    // Check size (2MB max)
    if (file.size > 2 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, image: 'Image must be under 2MB' }));
      return;
    }

    setErrors((prev) => {
      const { image: _, ...rest } = prev;
      return rest;
    });

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setImage(base64);
      setImagePreview(base64);
    };
    reader.readAsDataURL(file);
  }

  function handleRemoveImage() {
    setImage('');
    setImagePreview('');
    if (fileInputRef.current) fileInputRef.current.value = '';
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
          {isEditing ? 'Edit Plant' : 'Add New Plant'}
        </h2>
        <p className="modal__subtitle">
          {isEditing
            ? 'Update your plant\'s details below.'
            : 'Add a new plant to your collection.'}
        </p>

        <form onSubmit={handleSubmit} id="plant-form" noValidate>
          <div className={`form-group${touched.name && errors.name ? ' form-group--error' : ''}`}>
            <label className="form-group__label" htmlFor="plant-name">
              Plant Name *
            </label>
            <input
              className={`form-group__input${touched.name && errors.name ? ' form-group__input--error' : ''}`}
              id="plant-name"
              type="text"
              placeholder="e.g., Monstera Deliciosa"
              value={name}
              onChange={(e) => setName(e.target.value)}
              onBlur={() => handleBlur('name')}
              autoFocus
            />
            {touched.name && errors.name && (
              <p className="form-group__error"><AlertCircle size={13} /> {errors.name}</p>
            )}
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

          <div className={`form-group${touched.wateringFrequencyDays && errors.wateringFrequencyDays ? ' form-group--error' : ''}`}>
            <label className="form-group__label" htmlFor="plant-frequency">
              Watering Frequency (days) *
            </label>
            <input
              className={`form-group__input${touched.wateringFrequencyDays && errors.wateringFrequencyDays ? ' form-group__input--error' : ''}`}
              id="plant-frequency"
              type="number"
              min="1"
              max="365"
              placeholder="e.g., 7 for weekly"
              value={wateringFrequencyDays}
              onChange={(e) => setWateringFrequencyDays(e.target.value)}
              onBlur={() => handleBlur('wateringFrequencyDays')}
            />
            {touched.wateringFrequencyDays && errors.wateringFrequencyDays && (
              <p className="form-group__error"><AlertCircle size={13} /> {errors.wateringFrequencyDays}</p>
            )}
            <p className="form-group__hint">How many days between each watering</p>
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label className="form-group__label">
              Plant Photo
            </label>
            <div className="image-upload">
              {imagePreview ? (
                <div className="image-upload__preview">
                  <img src={imagePreview} alt="Plant preview" className="image-upload__img" />
                  <button
                    type="button"
                    className="image-upload__remove"
                    onClick={handleRemoveImage}
                    aria-label="Remove image"
                  >
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <label className="image-upload__dropzone" htmlFor="plant-image">
                  <span className="image-upload__icon"><ImagePlus size={28} /></span>
                  <span className="image-upload__text">Click to upload a photo</span>
                  <span className="image-upload__hint">Max 2MB — JPG, PNG, WebP</span>
                </label>
              )}
              <input
                ref={fileInputRef}
                type="file"
                id="plant-image"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="image-upload__input"
              />
            </div>
            {errors.image && (
              <p className="form-group__error"><AlertCircle size={13} /> {errors.image}</p>
            )}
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
              disabled={submitting}
              id="plant-form-submit"
            >
              {submitting
                ? 'Saving...'
                : isEditing
                  ? 'Save Changes'
                  : 'Add Plant'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
