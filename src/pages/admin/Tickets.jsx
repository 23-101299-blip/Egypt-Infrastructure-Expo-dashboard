import React from 'react';
import { DollarSign, Ticket, MoreVertical, Download } from 'lucide-react';
import './Tickets.css';

const Tickets = () => {
  const tiers = [
    { name: 'VIP Access', price: 1500, count: 156 },
    { name: 'General Admission', price: 300, count: 842 },
    { name: 'Student Pass', price: 50, count: 124 },
    { name: 'Media Pass', price: 0, count: 42 },
    { name: 'Government', price: 0, count: 88 }
  ];

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Ticket Sales</h1>
          <p className="page-subtitle">Live revenue monitoring and allocation tracking.</p>
        </div>
        <div className="header-actions">
          <button className="btn-secondary"><Download size={16} /> Export Report</button>
        </div>
      </header>

      <div className="tickets-overview">
        <div className="card revenue-card border-green">
          <div className="revenue-header">
            <span className="revenue-label">Total Revenue</span>
            <div className="revenue-icon"><DollarSign size={24} /></div>
          </div>
          <div className="revenue-value">$542,400</div>
          <div className="revenue-subtext">+14% from last week</div>
        </div>

        <div className="card revenue-card border-orange">
          <div className="revenue-header">
            <span className="revenue-label">Tickets Allocated</span>
            <div className="revenue-icon"><Ticket size={24} /></div>
          </div>
          <div className="revenue-value">1,252</div>
          <div className="revenue-progress">
            <div className="progress-bar-bg">
              <div className="progress-bar-fill bg-orange" style={{ width: '62%' }}></div>
            </div>
            <span className="progress-text">62% Capacity</span>
          </div>
        </div>
      </div>

      <h2 className="section-title">Sales by Tier</h2>
      <div className="ticket-tiers-grid">
        {tiers.map((tier, i) => (
          <div className="card tier-card" key={i}>
            <div className="tier-header">
              <h3 className="tier-name">{tier.name}</h3>
              <button className="btn-icon"><MoreVertical size={16} /></button>
            </div>
            <div className="tier-price">${tier.price}</div>
            
            <div className="tier-stats">
              <div className="tier-stat-item">
                <span className="stat-label">Sold</span>
                <span className="stat-value text-white">{tier.count}</span>
              </div>
              <div className="tier-stat-item">
                <span className="stat-label">Revenue</span>
                <span className="stat-value text-green">${(tier.count * tier.price).toLocaleString()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Tickets;
