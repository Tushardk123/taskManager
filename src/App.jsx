import { useEffect, useMemo, useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import TaskForm from './components/TaskForm';
import TaskFilter from './components/TaskFilter';
import TaskStats from './components/TaskStats';
import TaskList from './components/TaskList';
import Footer from './components/Footer';

const STORAGE_KEY = 'taskflow-tasks';

const sampleTasks = [
  {
    id: 1,
    title: 'Complete React Project',
    description: 'Finish the main dashboard and polish the styling for the portfolio demo.',
    dueDate: '2026-07-10',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 2,
    title: 'Prepare for Technical Interview',
    description: 'Review frontend concepts, React hooks, and project architecture.',
    dueDate: '2026-07-08',
    priority: 'High',
    status: 'Pending',
  },
  {
    id: 3,
    title: 'Update Resume',
    description: 'Add the new task management project and relevant metrics.',
    dueDate: '2026-07-12',
    priority: 'Medium',
    status: 'Completed',
  },
];

function App() {
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem(STORAGE_KEY);
    if (!savedTasks) {
      return sampleTasks;
    }

    try {
      return JSON.parse(savedTasks);
    } catch (error) {
      console.error('Failed to parse tasks from localStorage', error);
      return sampleTasks;
    }
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filter, setFilter] = useState('All');
  const [editingTask, setEditingTask] = useState(null);
  const [formMessage, setFormMessage] = useState('');

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      const matchesSearch =
        task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        task.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesFilter =
        filter === 'All' ||
        (filter === 'Pending' && task.status === 'Pending') ||
        (filter === 'Completed' && task.status === 'Completed') ||
        (filter === 'High Priority' && task.priority === 'High');

      return matchesSearch && matchesFilter;
    });
  }, [filter, searchTerm, tasks]);

  const stats = useMemo(() => {
    return {
      total: tasks.length,
      pending: tasks.filter((task) => task.status === 'Pending').length,
      completed: tasks.filter((task) => task.status === 'Completed').length,
      highPriority: tasks.filter((task) => task.priority === 'High').length,
    };
  }, [tasks]);

  const handleAddTask = (task) => {
    const newTask = {
      ...task,
      id: Date.now(),
      status: 'Pending',
    };
    setTasks([newTask, ...tasks]);
    setFormMessage('Task added successfully.');
  };

  const handleUpdateTask = (updatedTask) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    );
    setEditingTask(null);
    setFormMessage('Task updated successfully.');
  };

  const handleToggleComplete = (taskId) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId
          ? { ...task, status: task.status === 'Completed' ? 'Pending' : 'Completed' }
          : task,
      ),
    );
  };

  const handleEditTask = (task) => {
    setEditingTask(task);
    setFormMessage('');
  };

  const handleDeleteTask = (taskId) => {
    const confirmed = window.confirm('Delete this task?');
    if (confirmed) {
      setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
      setFormMessage('Task deleted.');
    }
  };

  const resetEditing = () => {
    setEditingTask(null);
    setFormMessage('');
  };

  return (
    <div className="app-shell">
      <Navbar />
      <main className="dashboard">
        <section className="hero-card">
          <div>
            <p className="eyebrow">Productivity dashboard</p>
            <h1>Turn your plans into progress.</h1>
            <p>
              Track deadlines, priorities, and daily momentum in one polished workspace.
            </p>
          </div>
          <div className="hero-badge">{stats.total} tasks tracked</div>
        </section>

        <TaskStats stats={stats} />

        <section className="content-grid">
          <TaskForm
            onAddTask={handleAddTask}
            onUpdateTask={handleUpdateTask}
            editingTask={editingTask}
            onCancelEdit={resetEditing}
            formMessage={formMessage}
            setFormMessage={setFormMessage}
          />

          <section className="task-panel">
            <TaskFilter
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              filter={filter}
              onFilterChange={setFilter}
            />

            <TaskList
              tasks={filteredTasks}
              onToggleComplete={handleToggleComplete}
              onEdit={handleEditTask}
              onDelete={handleDeleteTask}
            />
          </section>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
