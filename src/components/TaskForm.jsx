import { useEffect, useState } from 'react';
import { FiPlusCircle, FiEdit3 } from 'react-icons/fi';

const emptyForm = {
  title: '',
  description: '',
  dueDate: '',
  priority: 'Medium',
};

function TaskForm({ onAddTask, onUpdateTask, editingTask, onCancelEdit, formMessage, setFormMessage }) {
  const [formData, setFormData] = useState(emptyForm);
  const [error, setError] = useState('');

  useEffect(() => {
    if (editingTask) {
      setFormData({
        title: editingTask.title,
        description: editingTask.description,
        dueDate: editingTask.dueDate,
        priority: editingTask.priority,
      });
    } else {
      setFormData(emptyForm);
    }
  }, [editingTask]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!formData.title.trim()) {
      setError('Task title is required.');
      setFormMessage('');
      return;
    }

    const taskPayload = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      dueDate: formData.dueDate,
      priority: formData.priority,
    };

    if (editingTask) {
      onUpdateTask({ ...editingTask, ...taskPayload });
      setError('');
      setFormData(emptyForm);
    } else {
      onAddTask(taskPayload);
      setError('');
      setFormData(emptyForm);
    }
  };

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError('');
    setFormMessage('');
  };

  return (
    <section className="task-form-card">
      <h2>{editingTask ? 'Update Task' : 'Add New Task'}</h2>
      <p className="form-description">Capture goals, deadlines, and priorities in seconds.</p>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="title">Task Title</label>
          <input
            id="title"
            name="title"
            value={formData.title}
            onChange={handleInputChange}
            placeholder="What needs to be done?"
          />
          {error ? <p className="error-text">{error}</p> : null}
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleInputChange}
            placeholder="Add useful notes or context"
          />
        </div>

        <div className="form-group">
          <label htmlFor="dueDate">Due Date</label>
          <input id="dueDate" type="date" name="dueDate" value={formData.dueDate} onChange={handleInputChange} />
        </div>

        <div className="form-group">
          <label htmlFor="priority">Priority</label>
          <select id="priority" name="priority" value={formData.priority} onChange={handleInputChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {editingTask ? <FiEdit3 style={{ marginRight: '0.35rem' }} /> : <FiPlusCircle style={{ marginRight: '0.35rem' }} />}
            {editingTask ? 'Update Task' : 'Add Task'}
          </button>
          {editingTask ? (
            <button type="button" className="btn-secondary" onClick={onCancelEdit}>
              Cancel
            </button>
          ) : null}
        </div>
        {formMessage ? <p className="success-text">{formMessage}</p> : null}
      </form>
    </section>
  );
}

export default TaskForm;
