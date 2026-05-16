import React from 'react';
import { Download, Calendar as CalendarIcon, TrendingUp, TrendingDown } from 'lucide-react';
import './Analytics.css';

const Analytics = () => {
  const exhibitors = [
    { name: 'Egypt Build Group', country: 'Egypt', leads: 452 },
    { name: 'Saudi Infra Co.', country: 'KSA', leads: 384 },
    { name: 'UAE Smart Tech', country: 'UAE', leads: 312 },
    { name: 'United Kingdom Partners', country: 'UK', leads: 288 },
  ];

  return (
    <div className="admin-page">
      <header className="page-header">
        <div>
          <h1 className="page-title">Analytics Reports</h1>
          <p className="page-subtitle">Historical data and predictive growth modeling.</p>
        </div>
        <div className="header-actions">
          <div className="date-picker-mock">
            <CalendarIcon size={14} /> Last 30 Days
          </div>
          <button className="btn-secondary"><Download size={16} /> Export Data</button>
        </div>
      </header>

      <div className="analytics-grid">
        <div className="card analytics-card full-width">
          <div className="analytics-header">
            <h2 className="section-title" style={{margin:0}}>Registration Velocity</h2>
            <div className="stat-trend positive"><TrendingUp size={14}/> +12% growth</div>
          </div>
          <div className="chart-container">
            <div className="line-chart-svg">
              <svg viewBox="0 0 100 40" preserveAspectRatio="none" style={{width: '100%', height: '100%', overflow: 'visible'}}>
                <path d="M0,35 Q10,30 20,25 T40,15 T60,20 T80,5 T100,0" fill="none" stroke="#FF5B14" strokeWidth="1.5" />
                <path d="M0,35 Q10,30 20,25 T40,15 T60,20 T80,5 T100,0 L100,40 L0,40 Z" fill="url(#gradient)" />
                <defs>
                  <linearGradient id="gradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(255, 91, 20, 0.2)" />
                    <stop offset="100%" stopColor="rgba(255, 91, 20, 0)" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
          </div>
        </div>

        <div className="card analytics-card">
          <h2 className="section-title">Lead Distribution</h2>
          <div className="donut-chart-container">
            <div className="donut-chart" style={{background: 'conic-gradient(var(--primary) 0% 45%, #3b82f6 45% 70%, #10b981 70% 85%, #8b5cf6 85% 100%)'}}>
              <div className="donut-hole">
                <span className="donut-total">8,402</span>
                <span className="donut-label">Total Leads</span>
              </div>
            </div>
          </div>
        </div>

        <div className="card analytics-card">
          <h2 className="section-title">Top Exhibitors</h2>
          <div className="ranking-list">
            {exhibitors.map((ex, i) => (
              <div className="ranking-item" key={i}>
                <div className="rank-num">{i + 1}</div>
                <div className="rank-name">{ex.name}</div>
                <div className="rank-value">{ex.leads} Leads</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
