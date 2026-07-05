import { FiCheckCircle, FiEdit3, FiTrash2 } from 'react-icons/fi';

function TaskItem({ task, onToggleComplete, onEdit, onDelete }) {
  return (
    <article className={`task-card ${task.status === 'Completed' ? 'completed' : ''}`}>
      <div className="task-meta">
        <div>
          <h3 className="task-title">{task.title}</h3>
          <p className="task-description">{task.description || 'No additional details provided.'}</p>
        </div>
        <div className="badge-row">
          <span className={`priority-badge ${task.priority.toLowerCase()}`}>{task.priority}</span>
          <span className={`status-badge ${task.status.toLowerCase()}`}>{task.status}</span>
        </div>
      </div>
      <div className="badge-row">
        <span className="status-badge pending">Due {task.dueDate || 'No date'}</span>
      </div>
      <div className="task-actions">
        <button type="button" className={`icon-btn complete`} onClick={() => onToggleComplete(task.id)}>
          <FiCheckCircle />
          {task.status === 'Completed' ? 'Mark Pending' : 'Mark Complete'}
        </button>
        <button type="button" className="icon-btn edit" onClick={() => onEdit(task)}>
          <FiEdit3 />
          Edit
        </button>
        <button type="button" className="icon-btn delete" onClick={() => onDelete(task.id)}>
          <FiTrash2 />
          Delete
        </button>
      </div>
    </article>
  );
}

export default TaskItem;
