import { FiList, FiCheckCircle, FiAlertCircle, FiFlag } from 'react-icons/fi';

function TaskStats({ stats }) {
  const cards = [
    { label: 'Total Tasks', value: stats.total, icon: <FiList /> },
    { label: 'Pending', value: stats.pending, icon: <FiAlertCircle /> },
    { label: 'Completed', value: stats.completed, icon: <FiCheckCircle /> },
    { label: 'High Priority', value: stats.highPriority, icon: <FiFlag /> },
  ];

  return (
    <section className="stats-grid">
      {cards.map((card) => (
        <div key={card.label} className="stat-card">
          <h3>{card.label}</h3>
          <div className="stat-value">{card.value}</div>
          <div style={{ marginTop: '0.35rem', color: '#7da1d0' }}>{card.icon}</div>
        </div>
      ))}
    </section>
  );
}

export default TaskStats;
