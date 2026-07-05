import TaskItem from './TaskItem';

function TaskList({ tasks, onToggleComplete, onEdit, onDelete }) {
  if (!tasks.length) {
    return (
      <div className="empty-state">
        <h3>No tasks found.</h3>
        <p>Add your first task and start being productive!</p>
      </div>
    );
  }

  return (
    <div className="task-list">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onToggleComplete={onToggleComplete}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TaskList;
