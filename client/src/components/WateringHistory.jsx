import { useState, useEffect } from 'react';
import { AlertCircle, Droplets } from 'lucide-react';
import { fetchWateringHistory } from '../api/api';

function formatDateTime(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

function timeAgo(dateString) {
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 30) return `${diffDays}d ago`;
  return formatDateTime(dateString);
}

export default function WateringHistory({ plantId, plantName, onClose }) {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        const data = await fetchWateringHistory(plantId);
        setHistory(data.history || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [plantId]);

  useEffect(() => {
    function handleKeyDown(e) {
      if (e.key === 'Escape') onClose();
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  return (
    <div className="modal-overlay" onClick={onClose} id="history-overlay">
      <div className="modal history-modal" onClick={(e) => e.stopPropagation()} id="history-modal">
        <h2 className="modal__title">
          Watering History
        </h2>
        <p className="modal__subtitle">
          {plantName} — {history.length} watering event{history.length !== 1 ? 's' : ''} recorded
        </p>

        <div className="history-content">
          {loading && (
            <div className="history-loading">
              <div className="loading__spinner" />
              <p>Loading history...</p>
            </div>
          )}

          {error && (
            <p className="history-error"><AlertCircle size={16} /> {error}</p>
          )}

          {!loading && !error && history.length === 0 && (
            <div className="history-empty">
              <span className="history-empty__icon"><Droplets size={32} /></span>
              <p>No watering events recorded yet.</p>
            </div>
          )}

          {!loading && !error && history.length > 0 && (
            <ul className="history-timeline">
              {history.map((entry, index) => (
                <li key={entry._id || index} className="history-timeline__item">
                  <div className="history-timeline__dot" />
                  <div className="history-timeline__content">
                    <span className="history-timeline__date">
                      {formatDateTime(entry.wateredAt)}
                    </span>
                    <span className="history-timeline__ago">
                      {timeAgo(entry.wateredAt)}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="modal__actions">
          <button className="btn btn--modal-secondary" onClick={onClose} id="close-history-btn">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
