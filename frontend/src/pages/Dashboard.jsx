import { useState, useEffect, useCallback } from 'react';
import Navbar from '../components/Navbar';
import TaskForm from '../components/TaskForm';
import TaskList from '../components/TaskList';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Dashboard = () => {
  const { user } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingTask, setEditingTask] = useState(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedSearch(search), 400);
    return () => clearTimeout(timer);
  }, [search]);

  const fetchTasks = useCallback(async (page = 1) => {
    setLoading(true);
    setError('');
    try {
      const params = { page, limit: 10 };
      if (debouncedSearch) params.search = debouncedSearch;
      if (statusFilter) params.status = statusFilter;

      const { data } = await api.get('/tasks', { params });
      setTasks(data.tasks);
      setPagination(data.pagination);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [debouncedSearch, statusFilter]);

  useEffect(() => {
    fetchTasks(1);
  }, [fetchTasks]);

  const handleCreate = async (formData) => {
    await api.post('/tasks', formData);
    fetchTasks(pagination.page);
  };

  const handleUpdate = async (formData) => {
    await api.put(`/tasks/${editingTask._id}`, formData);
    setEditingTask(null);
    fetchTasks(pagination.page);
  };

  const handleToggle = async (id) => {
    try {
      await api.patch(`/tasks/${id}/toggle`);
      fetchTasks(pagination.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update task');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      await api.delete(`/tasks/${id}`);
      fetchTasks(pagination.page);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to delete task');
    }
  };

  const pendingCount = tasks.filter((t) => t.status === 'pending').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  return (
    <div className="dashboard">
      <Navbar />
      <main className="dashboard-content">
        <header className="dashboard-header">
          <h1>Hello, {user?.name?.split(' ')[0] || 'there'}!</h1>
          <p>Manage your tasks efficiently</p>
        </header>

        <div className="stats-row">
          <div className="stat-card">
            <div className="label">Total (page)</div>
            <div className="value">{tasks.length}</div>
          </div>
          <div className="stat-card">
            <div className="label">Pending</div>
            <div className="value">{pendingCount}</div>
          </div>
          <div className="stat-card">
            <div className="label">Completed</div>
            <div className="value">{completedCount}</div>
          </div>
          <div className="stat-card">
            <div className="label">All tasks</div>
            <div className="value">{pagination.total}</div>
          </div>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        <TaskForm
          task={editingTask}
          onSubmit={editingTask ? handleUpdate : handleCreate}
          onCancel={() => setEditingTask(null)}
        />

        <div className="toolbar">
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search tasks"
          />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by status"
          >
            <option value="">All statuses</option>
            <option value="pending">Pending</option>
            <option value="completed">Completed</option>
          </select>
        </div>

        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : (
          <>
            <TaskList
              tasks={tasks}
              onToggle={handleToggle}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />

            {pagination.pages > 1 && (
              <div className="pagination">
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.page <= 1}
                  onClick={() => fetchTasks(pagination.page - 1)}
                >
                  Previous
                </button>
                <span className="pagination-info">
                  Page {pagination.page} of {pagination.pages}
                </span>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={pagination.page >= pagination.pages}
                  onClick={() => fetchTasks(pagination.page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
