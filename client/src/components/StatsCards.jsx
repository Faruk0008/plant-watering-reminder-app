import { Leaf, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

export default function StatsCards({ plants }) {
  const total = plants.length;
  const healthy = plants.filter((p) => p.status === 'ok').length;
  const dueToday = plants.filter((p) => p.status === 'due today').length;
  const overdue = plants.filter((p) => p.status === 'overdue').length;

  const stats = [
    { label: 'Total Plants', count: total, icon: <Leaf size={18} />, colorClass: 'stats-card--total' },
    { label: 'Healthy', count: healthy, icon: <CheckCircle2 size={18} />, colorClass: 'stats-card--healthy' },
    { label: 'Due Today', count: dueToday, icon: <Clock size={18} />, colorClass: 'stats-card--due' },
    { label: 'Overdue', count: overdue, icon: <AlertTriangle size={18} />, colorClass: 'stats-card--overdue' },
  ];

  return (
    <div className="stats-cards" id="stats-cards">
      {stats.map((stat) => (
        <div key={stat.label} className={`stats-card ${stat.colorClass}`}>
          <span className="stats-card__icon">{stat.icon}</span>
          <div className="stats-card__content">
            <span className="stats-card__count">{stat.count}</span>
            <span className="stats-card__label">{stat.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
