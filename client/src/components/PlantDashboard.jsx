import { useState, useEffect, useCallback, useMemo } from 'react';
import { Plus, Leaf, Search, AlertCircle, Trash2, RefreshCw, CheckCircle2 } from 'lucide-react';
import PlantCard from './PlantCard';
import PlantForm from './PlantForm';
import SearchFilterBar from './SearchFilterBar';
import StatsCards from './StatsCards';
import DarkModeToggle from './DarkModeToggle';
import {
  fetchPlants,
  createPlant,
  waterPlant as waterPlantApi,
  updatePlant,
  deletePlant as deletePlantApi,
} from '../api/api';

export default function PlantDashboard() {
  const [plants, setPlants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Modal state
  const [showForm, setShowForm] = useState(false);
  const [editingPlant, setEditingPlant] = useState(null);

  // Confirm delete state
  const [deletingPlant, setDeletingPlant] = useState(null);

  // Toast state
  const [toast, setToast] = useState(null);

  // Search, filter, sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  function showToast(message, type = 'success') {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  }

  const loadPlants = useCallback(async () => {
    try {
      setError(null);
      const data = await fetchPlants();
      setPlants(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPlants();
  }, [loadPlants]);

  // Filtered & sorted plants
  const filteredPlants = useMemo(() => {
    let result = [...plants];

    // Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          (p.species && p.species.toLowerCase().includes(q))
      );
    }

    // Status filter
    if (statusFilter !== 'all') {
      result = result.filter((p) => p.status === statusFilter);
    }

    // Sort
    switch (sortBy) {
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'overdue':
        result.sort((a, b) => a.daysUntilNextWatering - b.daysUntilNextWatering);
        break;
      case 'recent':
      default:
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
    }

    return result;
  }, [plants, searchQuery, statusFilter, sortBy]);

  // Handlers
  async function handleCreate(plantData) {
    const newPlant = await createPlant(plantData);
    setPlants((prev) => [newPlant, ...prev]);
    showToast(`${plantData.name} added successfully`);
  }

  async function handleWater(id) {
    const updated = await waterPlantApi(id);
    setPlants((prev) => prev.map((p) => (p._id === id ? updated : p)));
    showToast('Plant watered successfully');
  }

  function handleEditOpen(plant) {
    setEditingPlant(plant);
    setShowForm(true);
  }

  async function handleUpdate(plantData) {
    const updated = await updatePlant(editingPlant._id, plantData);
    setPlants((prev) => prev.map((p) => (p._id === editingPlant._id ? updated : p)));
    showToast(`${plantData.name} updated`);
  }

  function handleDeleteOpen(plant) {
    setDeletingPlant(plant);
  }

  async function handleDeleteConfirm() {
    if (!deletingPlant) return;
    try {
      await deletePlantApi(deletingPlant._id);
      setPlants((prev) => prev.filter((p) => p._id !== deletingPlant._id));
      showToast(`${deletingPlant.name} removed`);
    } catch (err) {
      showToast(err.message, 'error');
    } finally {
      setDeletingPlant(null);
    }
  }

  function handleFormClose() {
    setShowForm(false);
    setEditingPlant(null);
  }

  // --- Render ---

  if (loading) {
    return (
      <div className="loading" id="loading-state">
        <div className="loading__spinner" />
        <p className="loading__text">Loading your plants...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-state" id="error-state">
        <span className="error-state__icon"><AlertCircle size={40} strokeWidth={1.5} /></span>
        <h2 className="error-state__title">Connection Error</h2>
        <p className="error-state__text">{error}</p>
        <button className="btn btn--primary" onClick={loadPlants} id="retry-btn">
          <RefreshCw size={15} />
          Retry
        </button>
      </div>
    );
  }

  return (
    <>
      {/* Header */}
      <header className="app-header" id="app-header">
        <DarkModeToggle />
        <h1 className="app-header__title">Plant Watering Reminder</h1>
        <p className="app-header__subtitle">Track your plants and never miss a watering</p>
      </header>

      {/* Stats Cards */}
      {plants.length > 0 && <StatsCards plants={plants} />}

      {/* Toolbar */}
      <div className="toolbar" id="toolbar">
        <button
          className="btn btn--primary"
          onClick={() => {
            setEditingPlant(null);
            setShowForm(true);
          }}
          id="add-plant-btn"
        >
          <Plus size={15} />
          Add Plant
        </button>
      </div>

      {/* Search / Filter / Sort */}
      {plants.length > 0 && (
        <SearchFilterBar
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          statusFilter={statusFilter}
          onStatusFilterChange={setStatusFilter}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
      )}

      {/* Plants Grid or Empty State */}
      {plants.length === 0 ? (
        <div className="empty-state" id="empty-state">
          <span className="empty-state__icon"><Leaf size={48} strokeWidth={1} /></span>
          <h2 className="empty-state__title">No plants yet</h2>
          <p className="empty-state__text">
            Start building your collection. Add your first plant and we'll
            remind you when it's time to water.
          </p>
          <button
            className="btn btn--primary"
            onClick={() => setShowForm(true)}
            id="add-first-plant-btn"
          >
            <Plus size={15} />
            Add Your First Plant
          </button>
        </div>
      ) : filteredPlants.length === 0 ? (
        <div className="empty-state" id="no-results-state">
          <span className="empty-state__icon"><Search size={48} strokeWidth={1} /></span>
          <h2 className="empty-state__title">No matches found</h2>
          <p className="empty-state__text">
            Try adjusting your search or filters to find your plants.
          </p>
          <button
            className="btn btn--ghost"
            onClick={() => {
              setSearchQuery('');
              setStatusFilter('all');
            }}
            id="clear-filters-btn"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="plants-grid" id="plants-grid">
          {filteredPlants.map((plant) => (
            <PlantCard
              key={plant._id}
              plant={plant}
              onWater={handleWater}
              onEdit={handleEditOpen}
              onDelete={handleDeleteOpen}
            />
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {showForm && (
        <PlantForm
          onSubmit={editingPlant ? handleUpdate : handleCreate}
          onClose={handleFormClose}
          initialData={editingPlant}
        />
      )}

      {/* Delete Confirmation Dialog */}
      {deletingPlant && (
        <div className="confirm-overlay" onClick={() => setDeletingPlant(null)} id="confirm-overlay">
          <div
            className="confirm-dialog"
            onClick={(e) => e.stopPropagation()}
            id="confirm-dialog"
          >
            <span className="confirm-dialog__icon"><Trash2 size={22} /></span>
            <h3 className="confirm-dialog__title">Delete {deletingPlant.name}?</h3>
            <p className="confirm-dialog__text">
              This action cannot be undone. The plant will be permanently removed.
            </p>
            <div className="confirm-dialog__actions">
              <button
                className="btn btn--modal-secondary"
                onClick={() => setDeletingPlant(null)}
                id="cancel-delete-btn"
              >
                Cancel
              </button>
              <button
                className="btn btn--confirm-danger"
                onClick={handleDeleteConfirm}
                id="confirm-delete-btn"
              >
                <Trash2 size={14} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Toast Notification */}
      {toast && (
        <div className={`toast toast--${toast.type}`} id="toast">
          {toast.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          {toast.message}
        </div>
      )}
    </>
  );
}
