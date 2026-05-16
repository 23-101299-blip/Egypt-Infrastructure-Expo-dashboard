import React from 'react';
import { Users, Calendar, Ticket, TrendingUp } from 'lucide-react';
import './Dashboard.css';

const Dashboard = () => {
  // Mock Data for UI-only version
  const stats = [
    { title: 'Total Visitors', value: '1,284', trend: '+12.5%', icon: <Users />, color: 'blue' },
    { title: 'Active Sessions', value: '42', trend: '+3.2%', icon: <Calendar />, color: 'orange' },
    { title: 'Ticket Sales', value: '$84,200', trend: '+18.7%', icon: <Ticket />, color: 'green' },
    { title: 'Lead Velocity', value: '84%', trend: '+5.4%', icon: <TrendingUp />, color: 'red' },
  ];

  const recentActivity = [
    { id: 1, type: 'registration', user: 'Karim Hassan', project: 'New Admin Capital', time: '2 mins ago' },
    { id: 2, type: 'session', user: 'Dr. Ahmed Youssef', project: 'Smart Cities Keynote', time: '15 mins ago' },
    { id: 3, type: 'ticket', user: 'Sarah Miller', project: 'VIP Access', time: '1 hour ago' },
  ];

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Command Center</h1>
          <p className="page-subtitle">Real-time overview of the Egypt Infrastructure Expo.</p>
        </div>
      </header>

      <div className="quick-stats-grid">
        {stats.map((stat, i) => (
          <div className="card stat-card" key={i}>
            <div className="stat-header">
              <span className="stat-title">{stat.title}</span>
              <div className={`stat-icon bg-${stat.color}`}>{stat.icon}</div>
            </div>
            <div className="stat-value">{stat.value}</div>
            <div className="stat-trend positive">{stat.trend}</div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="card main-chart">
          <div className="card-title">Registration Velocity</div>
          <div className="bar-chart-mock">
            {[40, 70, 45, 90, 65, 80, 50, 95, 75, 85].map((h, i) => (
              <div key={i} className="bar" style={{ height: `${h}%` }}></div>
            ))}
          </div>
        </div>

        <div className="card side-list">
          <div className="card-title">Live Feed</div>
          <div className="status-list">
            {recentActivity.map(item => (
              <div className="status-item" key={item.id}>
                <div className="status-text">
                  <strong>{item.user}</strong> {item.type === 'registration' ? 'registered for' : 'updated'} <strong>{item.project}</strong>
                </div>
                <div className="status-badge">{item.time}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
