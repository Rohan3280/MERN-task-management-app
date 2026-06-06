const TaskItem = ({ task, onToggle, onEdit, onDelete }) => {
  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <article className={`task-item ${task.status === 'completed' ? 'completed' : ''}`}>
      <input
        type="checkbox"
        className="task-checkbox"
        checked={task.status === 'completed'}
        onChange={() => onToggle(task._id)}
        aria-label={`Mark "${task.title}" as ${task.status === 'completed' ? 'pending' : 'completed'}`}
      />
      <div className="task-body">
        <h3 className="task-title">{task.title}</h3>
        {task.description && <p className="task-description">{task.description}</p>}
        <div className="task-meta">
          <span className={`status-badge ${task.status}`}>{task.status}</span>
          <span className="task-date">Created {formatDate(task.createdAt)}</span>
        </div>
      </div>
      <div className="task-actions">
        <button type="button" className="btn btn-secondary btn-sm" onClick={() => onEdit(task)}>
          Edit
        </button>
        <button type="button" className="btn btn-danger btn-sm" onClick={() => onDelete(task._id)}>
          Delete
        </button>
      </div>
    </article>
  );
};

export default TaskItem;
